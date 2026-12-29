// Solo para probar en local (no se publica): Postgres de verdad en memoria con agenda.sql, y un Stripe de mentira.
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import type { Db, Fila, Sesion, Stripe } from "./agenda.ts";

export async function crearBase() {
  const pg = new PGlite();
  await pg.exec("create role anon nologin; create role authenticated nologin; create role service_role nologin; grant usage on schema public to anon, authenticated;");
  await pg.exec("alter default privileges in schema public grant all on tables to anon, authenticated;");
  await pg.exec(readFileSync(new URL("./agenda.sql", import.meta.url), "utf8"));
  return pg;
}

const COLUMNAS = ["estado", "sesion", "expira", "nombre", "correo", "telefono", "nota"];
const SELECT = "select id, tipo, fecha::text as fecha, estado, curso, nombre, correo, telefono, nota, sesion, expira from web_reservas";
const fila = (r: any): Fila => ({ ...r, expira: r.expira ? new Date(r.expira).toISOString() : null });

export function dbLocal(pg: PGlite): Db {
  return {
    async activas(desde) { return (await pg.query(`${SELECT} where estado <> 'liberada' and fecha >= $1 order by 3`, [desde])).rows.map(fila); },
    async porId(id) { const r = await pg.query(`${SELECT} where id = $1`, [id]); return r.rows[0] ? fila(r.rows[0]) : null; },
    async apartar(a) {
      const r = await pg.query<{ x: any }>("select lilly_apartar($1,$2,$3,$4,$5,$6,$7,4,$8) as x", [a.tipo, a.fecha, a.curso, a.nombre, a.telefono, a.nota, a.expira, a.conexion]);
      return r.rows[0].x;
    },
    async cambiar(id, c) {
      const k = Object.keys(c).filter((x) => COLUMNAS.includes(x));
      await pg.query(`update web_reservas set ${k.map((x, i) => `${x} = $${i + 2}`).join(", ")} where id = $1`, [id, ...k.map((x) => (c as any)[x])]);
    },
  };
}

export function stripeFalso(pagina = (s: Sesion) => `https://checkout.example/${s.id}`, ahora = () => new Date()) {
  const sesiones: Record<string, Sesion & { p: URLSearchParams }> = {};
  let n = 0;
  const stripe: Stripe = {
    async crear(p) {
      const s = { id: `cs_prueba_${++n}`, status: "open", payment_status: "unpaid", p } as Sesion & { p: URLSearchParams };
      s.url = pagina(s);
      return (sesiones[s.id] = s);
    },
    async ver(id) {
      const s = sesiones[id];
      if (s?.status === "open" && Number(s.p.get("expires_at") ?? Infinity) * 1000 < ahora().getTime()) s.status = "expired";
      return s ?? null;
    },
    async cerrar(id) { const s = sesiones[id]; if (!s || s.status !== "open") return false; s.status = "expired"; return true; },
  };
  const pagar = (id: string) => Object.assign(sesiones[id], {
    status: "complete", payment_status: "paid",
    customer_details: { name: "Alumna Ejemplo", email: "alumna@ejemplo.com", phone: "+1 000 000 0000" },
  });
  return { stripe, sesiones, pagar };
}
