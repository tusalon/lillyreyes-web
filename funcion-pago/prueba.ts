// node prueba.ts — reglas de la agenda contra Postgres en memoria. No toca Supabase ni Stripe.
import assert from "node:assert/strict";
import { manejar, type Deps } from "./agenda.ts";
import { crearBase, dbLocal, stripeFalso } from "./local.ts";

const pg = await crearBase();
await pg.exec("select 1"); // la base está lista
let ahora = new Date("2026-12-29T15:00:00Z"); // 10:00 en Florida
const { stripe, sesiones, pagar } = stripeFalso(undefined, () => ahora);
const CLAVE = "clave-de-prueba-larga";
const deps: Deps = { db: dbLocal(pg), stripe, claveAgenda: CLAVE, ahora: () => ahora, esperar: async () => {} };

async function llamar(metodo: string, cuerpo?: unknown, clave?: string) {
  const r = await manejar(new Request("https://x/pago-lilly", {
    method: metodo, headers: { origin: "https://lillyreyes.com", ...(clave ? { "x-clave": clave } : {}) },
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  }), deps);
  return { estado: r.status, ...(await r.json()) };
}
const libres = async () => {
  const { ocupadas, desde, hasta } = await llamar("GET");
  return { ocupadas: ocupadas as string[], desde, hasta };
};
let n = 0;
const ok = (t: string) => console.log(`✓ ${++n}. ${t}`);

assert.deepEqual(await libres(), { ocupadas: [], desde: "2027-01-12", hasta: "2027-01-29" });
ok("2 semanas de aviso y 1 mes: del 12 al 29 de enero");

assert.equal((await llamar("POST", { curso: "rusa", fecha: "2027-01-11" })).estado, 409);
assert.equal((await llamar("POST", { curso: "rusa", fecha: "2027-01-13" })).estado, 409);
assert.equal((await llamar("POST", { curso: "rusa", fecha: "2027-02-01" })).estado, 409);
assert.equal((await llamar("POST", { curso: "rusa", fecha: "2027-13-99" })).estado, 409);
assert.equal((await llamar("POST", { curso: "nada", fecha: "2027-01-12" })).estado, 400);
ok("rechaza antes de 2 semanas, miércoles, más de 1 mes, fecha inventada y clase inexistente");

const a = await llamar("POST", { curso: "rusa", fecha: "2027-01-18" });
assert.equal(a.estado, 200);
const sa = Object.values(sesiones)[0];
assert.equal(sa.p.get("line_items[0][price_data][unit_amount]"), "22500");
assert.equal(sa.p.get("metadata[fecha]"), "2027-01-18");
assert.equal(sa.p.get("metadata[hora]"), "10:00 a. m.");
assert.equal(sa.p.get("metadata[reserva]"), a.reserva);
assert.match(sa.p.get("success_url")!, /\?pago=ok&curso=rusa&fecha=2027-01-18#formaciones$/);
assert.ok(Number(sa.p.get("expires_at")) - ahora.getTime() / 1000 >= 30 * 60);
ok("cobra el 50 %, manda fecha y hora a Stripe y aparta la fecha 31 minutos");

assert.deepEqual((await libres()).ocupadas, ["2027-01-18", "2027-01-19"]);
assert.equal((await llamar("POST", { curso: "tip", fecha: "2027-01-19" })).estado, 409);
ok("reservado el lunes, el martes queda cerrado");

await llamar("POST", { accion: "soltar", reserva: a.reserva });
assert.equal(sa.status, "expired");
assert.deepEqual((await libres()).ocupadas, []);
ok("si vuelve sin pagar, la fecha se libera y esa sesión de pago se cierra");

const b = await llamar("POST", { curso: "tip", fecha: "2027-01-19" });
ahora = new Date("2026-12-29T15:40:00Z");
assert.deepEqual((await libres()).ocupadas, []);
ok("si no paga, a los 31 minutos vuelve a estar libre");

const c = await llamar("POST", { curso: "dual", fecha: "2027-01-12" });
pagar("cs_prueba_3");
ahora = new Date("2026-12-29T16:40:00Z");
assert.ok((await libres()).ocupadas.includes("2027-01-12"));
assert.equal((await deps.db.porId(c.reserva))!.estado, "confirmada");
assert.equal((await deps.db.porId(c.reserva))!.nombre, "Alumna Ejemplo");
ok("si pagó y el aviso de Stripe no llegó, igual queda confirmada");

await llamar("POST", { accion: "soltar", reserva: c.reserva });
assert.equal((await deps.db.porId(c.reserva))!.estado, "confirmada");
ok("nadie puede soltar una reserva ya pagada");

assert.equal((await llamar("POST", { accion: "agenda" })).estado, 401);
assert.equal((await llamar("POST", { accion: "agenda" }, "otra-clave-cualquiera")).estado, 401);
deps.claveAgenda = "corta";
assert.equal((await llamar("POST", { accion: "agenda" }, "corta")).estado, 503);
deps.claveAgenda = CLAVE;
ok("«Mi agenda» pide la clave, y con una clave corta se queda apagada");

assert.equal((await llamar("POST", { accion: "cerrar", fecha: "2027-01-25" }, CLAVE)).estado, 200);
assert.deepEqual((await libres()).ocupadas.filter((f) => f >= "2027-01-25"), ["2027-01-25"]);
ok("cerrar un lunes festivo deja libre el martes");

const m = await llamar("POST", { accion: "anotar", fecha: "2027-01-26", nombre: "  Pago   en efectivo ", curso: "foto" }, CLAVE);
assert.equal(m.estado, 200);
assert.equal(m.reservas.find((r: any) => r.fecha === "2027-01-26").nombre, "Pago en efectivo");
assert.equal((await llamar("POST", { accion: "anotar", fecha: "2027-01-19", nombre: "X" }, CLAVE)).estado, 200);
assert.equal((await llamar("POST", { accion: "anotar", fecha: "2027-01-18", nombre: "Y" }, CLAVE)).estado, 409);
ok("Lilly anota una alumna que pagó fuera y esa semana se cierra");

assert.equal((await llamar("POST", { accion: "anotar", fecha: "2027-01-04", nombre: "Cuarta" }, CLAVE)).estado, 200);
// enero ya tiene 4 alumnas (4, 12, 19 y 26): se cierra el mes entero para la web
const lleno = (await libres()).ocupadas;
assert.deepEqual(lleno, ["2027-01-12", "2027-01-18", "2027-01-19", "2027-01-25", "2027-01-26"]);
ok("con 4 alumnas en el mes no se ofrece ninguna fecha más de ese mes");

const lista = (await llamar("POST", { accion: "agenda" }, CLAVE)).reservas;
const cuarta = lista.find((r: any) => r.fecha === "2027-01-04");
assert.equal((await llamar("POST", { accion: "liberar", id: cuarta.id }, CLAVE)).estado, 200);
assert.equal((await libres()).ocupadas.includes("2027-01-04"), false);
ok("Lilly puede liberar una semana");

ahora = new Date("2027-01-20T15:00:00Z"); // ya en febrero hay sitio
const e = await llamar("POST", { curso: "marca", fecha: "2027-02-08" });
pagar(sesiones[`cs_prueba_${Object.keys(sesiones).length}`].id);
assert.equal((await llamar("POST", { accion: "agenda" }, CLAVE)).reservas.find((r: any) => r.id === e.reserva).estado, "confirmada");
ok("en «Mi agenda» una reserva recién pagada sale como pagada al momento");
ahora = new Date("2026-12-29T16:40:00Z");

const antes = Object.keys(sesiones).length;
const v = await llamar("POST", { curso: "rusa" });
assert.equal(v.estado, 200);
assert.equal(sesiones[`cs_prueba_${antes + 1}`].p.get("expires_at"), null);
ok("la web publicada hoy (sin fecha) sigue cobrando igual");

await pg.exec("delete from web_reservas");
assert.equal((await llamar("POST", { curso: "rusa", fecha: "2027-01-12" })).estado, 200);
assert.equal((await llamar("POST", { curso: "rusa", fecha: "2027-01-18" })).estado, 200);
assert.equal((await llamar("POST", { curso: "rusa", fecha: "2027-01-25" })).estado, 429);
ok("desde una misma conexión no se pueden apartar más de 2 fechas sin pagar");

await pg.exec("delete from web_reservas");
ahora = new Date("2026-12-29T17:00:00Z");
assert.equal((await llamar("POST", { accion: "anotar", fecha: "2027-01-12", nombre: "Alumna ya atendida" }, CLAVE)).estado, 200);
ahora = new Date("2027-01-20T15:00:00Z");
const despues = (await llamar("POST", { accion: "agenda" }, CLAVE)).reservas;
assert.deepEqual(despues.map((r: any) => r.fecha), ["2027-01-12"]);
assert.ok(!(await libres()).ocupadas.includes("2027-01-12"));
ok("la clase que ya pasó sigue en «Mi agenda» y cuenta en el mes");

await pg.exec("set role anon");
await assert.rejects(pg.query("select * from web_reservas"), /permission denied/);
await assert.rejects(pg.query("select lilly_apartar('web','2027-01-18',null,null,null,null,null,4,null)"), /permission denied/);
await pg.exec("reset role");
ok("un visitante no puede leer las alumnas ni apartar fechas directamente");

console.log(`\n${n} pruebas en verde`);
process.exit(0);
