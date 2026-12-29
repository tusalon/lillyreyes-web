// Reglas y peticiones de «pago-lilly»: fechas libres, cobro del depósito y «Mi agenda».
// Sin dependencias de Deno, para probarlo en el ordenador (node prueba.ts).

// Lo que decidió Lilly (29 dic 2026). La web enseña estas mismas reglas (reserva.js).
export const REGLAS = { dias: [1, 2], zona: "America/New_York", avisoDias: 14, maxMeses: 1, topeMes: 4, hora: "10:00 a. m." };
export const MINUTOS_APARTADA = 31; // Stripe no admite menos de 30

// Los precios están aquí (no en la web) para que nadie pueda cambiarlos desde el navegador.
// ponytail: duplican los de cursos.js; si cambia un precio, cambiarlo en los dos sitios.
export const CURSOS: Record<string, [string, number]> = {
  rusa: ["Manicura Rusa", 450],
  builder: ["Manicura Rusa y Balance con Builder Gel", 950],
  tip: ["Manicura Rusa y Extensión con Tip", 950],
  dual: ["Manicura Rusa y Dual System", 1100],
  foto: ["Fotografía profesional y edición", 250],
  contenido: ["Creación de contenido y redes sociales", 400],
  marca: ["Creación de marca personal desde cero", 500],
};
export const ORIGENES = ["https://lillyreyes.com", "https://www.lillyreyes.com", "http://localhost:8322", "http://localhost:8324"];

export type Fila = {
  id: string; tipo: "web" | "manual" | "cerrado"; fecha: string; estado: "apartada" | "confirmada" | "liberada";
  curso: string | null; nombre: string | null; correo: string | null; telefono: string | null; nota: string | null;
  sesion: string | null; expira: string | null;
};
export type Apartar = { tipo: Fila["tipo"]; fecha: string; curso: string | null; nombre: string | null; telefono: string | null; nota: string | null; expira: string | null; conexion: string | null };
export type Db = {
  /** Reservas y cierres no liberados desde esa fecha. */
  activas(desde: string): Promise<Fila[]>;
  porId(id: string): Promise<Fila | null>;
  apartar(a: Apartar): Promise<{ id: string } | { error: "ocupado" | "mes_lleno" | "demasiadas" }>;
  cambiar(id: string, cambios: Partial<Fila>): Promise<void>;
};
export type Sesion = {
  id: string; url?: string; status?: string; payment_status?: string;
  customer_details?: { email?: string; name?: string; phone?: string } | null;
};
export type Stripe = {
  crear(p: URLSearchParams): Promise<Sesion | null>;
  ver(id: string): Promise<Sesion | null>;
  cerrar(id: string): Promise<boolean>;
};
export type Deps = { db: Db; stripe: Stripe; claveAgenda: string; ahora?: () => Date; esperar?: (ms: number) => Promise<void> };

// ---- Fechas ("2027-01-11"), calculadas en UTC para que ningún cambio de hora mueva un día ----
const d = (f: string) => { const [a, m, x] = f.split("-").map(Number); return new Date(Date.UTC(a, m - 1, x)); };
const iso = (x: Date) => x.toISOString().slice(0, 10);
export const suma = (f: string, n: number) => { const x = d(f); x.setUTCDate(x.getUTCDate() + n); return iso(x); };
const dia = (f: string) => d(f).getUTCDay();
export const lunes = (f: string) => suma(f, -((dia(f) + 6) % 7));
export const esFecha = (f: unknown): f is string => typeof f === "string" && /^\d{4}-\d\d-\d\d$/.test(f) && iso(d(f)) === f;
function masMeses(f: string, m: number) {
  const x = d(f), n = x.getUTCDate();
  x.setUTCDate(1); x.setUTCMonth(x.getUTCMonth() + m);
  x.setUTCDate(Math.min(n, new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0)).getUTCDate()));
  return iso(x);
}
export function ventana(ahora: Date) {
  const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: REGLAS.zona, year: "numeric", month: "2-digit", day: "2-digit" }).format(ahora);
  return { hoy, desde: suma(hoy, REGLAS.avisoDias), hasta: masMeses(hoy, REGLAS.maxMeses) };
}
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
export const texto = (f: string) => `${DIAS[dia(f)]} ${d(f).getUTCDate()} de ${MESES[d(f).getUTCMonth()]} de ${d(f).getUTCFullYear()}`;

/** Los lunes y martes del periodo que la web NO puede ofrecer: cerrados, semana ya tomada o mes con 4 alumnas. */
export function ocupadas(filas: Fila[], desde: string, hasta: string): string[] {
  const vivas = filas.filter((f) => f.estado !== "liberada");
  const alumnas = vivas.filter((f) => f.tipo !== "cerrado");
  const semanas = new Set(alumnas.map((f) => lunes(f.fecha)));
  const cerrados = new Set(vivas.filter((f) => f.tipo === "cerrado").map((f) => f.fecha));
  const porMes: Record<string, number> = {};
  for (const f of alumnas) porMes[f.fecha.slice(0, 7)] = (porMes[f.fecha.slice(0, 7)] ?? 0) + 1;
  const no: string[] = [];
  for (let f = desde; f <= hasta; f = suma(f, 1)) {
    if (!REGLAS.dias.includes(dia(f))) continue;
    if (cerrados.has(f) || semanas.has(lunes(f)) || (porMes[f.slice(0, 7)] ?? 0) >= REGLAS.topeMes) no.push(f);
  }
  return no;
}

const pagada = (s: Sesion | null) => !!s && s.status === "complete" && s.payment_status === "paid";
const datosDe = (s: Sesion): Partial<Fila> => ({
  estado: "confirmada", expira: null,
  nombre: s.customer_details?.name ?? null, correo: s.customer_details?.email ?? null, telefono: s.customer_details?.phone ?? null,
});

/** Las fechas apartadas cuyo plazo venció: si se pagaron, quedan confirmadas; si no, vuelven a estar libres.
 *  Así el calendario no depende de que llegue el aviso de Stripe. Si Stripe no contesta, se dejan ocupadas. */
async function resolverVencidas(deps: Deps, filas: Fila[], ahora: Date, todas = false): Promise<Fila[]> {
  for (const f of filas) {
    if (f.estado !== "apartada" || !f.expira) continue;
    const vencida = new Date(f.expira) <= ahora;
    if (!vencida && !(todas && f.sesion)) continue; // «Mi agenda» pregunta por todas, para enseñar al momento las pagadas
    let cambios: Partial<Fila> | null = vencida ? { estado: "liberada" } : null;
    if (f.sesion) {
      const s = await deps.stripe.ver(f.sesion);
      if (!s || s.status === "open") cambios = null;
      else if (pagada(s)) cambios = datosDe(s);
    }
    if (cambios) { await deps.db.cambiar(f.id, cambios); Object.assign(f, cambios); }
  }
  return filas.filter((f) => f.estado !== "liberada");
}

/** La alumna volvió sin pagar: se cierra esa sesión de Stripe y su fecha queda libre. */
async function soltar(deps: Deps, id: unknown) {
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id)) return;
  const f = await deps.db.porId(id);
  if (!f || f.tipo !== "web" || f.estado !== "apartada") return;
  if (f.sesion && !(await deps.stripe.cerrar(f.sesion))) {
    const s = await deps.stripe.ver(f.sesion);
    if (s && pagada(s)) return deps.db.cambiar(f.id, datosDe(s));
    if (!s || s.status !== "expired") return; // en duda, se deja ocupada hasta que venza
  }
  await deps.db.cambiar(f.id, { estado: "liberada" });
}

async function igualSeguro(a: string, b: string) {
  const h = async (t: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));
  const [x, y] = await Promise.all([h(a), h(b)]);
  return x.reduce((s, v, i) => s | (v ^ y[i]), 0) === 0;
}

// Huella de la conexión: sirve para contar, no para saber quién es.
async function huella(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "desconocida";
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("lilly|" + ip)));
  return Array.from(h.slice(0, 16), (b) => b.toString(16).padStart(2, "0")).join("");
}
const limpio = (t: unknown, max: number) => String(t ?? "").replace(/\s+/g, " ").trim().slice(0, max) || null;

export async function manejar(req: Request, deps: Deps): Promise<Response> {
  const origen = req.headers.get("origin") ?? "";
  const base = ORIGENES.includes(origen) ? origen : ORIGENES[0];
  const cors = {
    "Access-Control-Allow-Origin": base,
    "Access-Control-Allow-Headers": "content-type, x-clave",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Vary": "Origin",
  };
  const json = (b: unknown, status = 200) =>
    new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" } });
  const ahora = (deps.ahora ?? (() => new Date()))();
  const v = ventana(ahora);
  const activas = async (todas = false) => resolverVencidas(deps, await deps.db.activas(lunes(v.hoy).slice(0, 8) + "01"), ahora, todas);

  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method === "GET") return json({ ocupadas: ocupadas(await activas(), v.desde, v.hasta), desde: v.desde, hasta: v.hasta });
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  let b: Record<string, unknown> = {};
  try { b = (await req.json()) ?? {}; } catch { return json({ error: "Petición no válida" }, 400); }

  // ---- «Mi agenda»: solo con la clave de Lilly ----
  if (b.accion === "agenda" || b.accion === "cerrar" || b.accion === "anotar" || b.accion === "liberar") {
    // Con una clave corta se podría adivinar probando: sin 12 caracteres la agenda queda apagada.
    if (deps.claveAgenda.length < 12) return json({ error: "La agenda todavía no tiene clave configurada." }, 503);
    if (!(await igualSeguro(req.headers.get("x-clave") ?? "", deps.claveAgenda))) {
      await (deps.esperar ?? ((ms: number) => new Promise((r) => setTimeout(r, ms))))(1500);
      return json({ error: "Clave incorrecta" }, 401);
    }
    if (b.accion === "cerrar" || b.accion === "anotar") {
      const f = b.fecha;
      if (!esFecha(f) || !REGLAS.dias.includes(dia(f)) || f < v.hoy || f > suma(v.hoy, 400)) return json({ error: "Esa fecha no es un lunes o martes válido." }, 400);
      const nombre = limpio(b.nombre, 80);
      if (b.accion === "anotar" && !nombre) return json({ error: "Escribe el nombre de la alumna." }, 400);
      await activas();
      const r = await deps.db.apartar({
        tipo: b.accion === "cerrar" ? "cerrado" : "manual", fecha: f, curso: CURSOS[String(b.curso)] ? String(b.curso) : null,
        nombre, telefono: limpio(b.telefono, 30), nota: limpio(b.nota, 200), expira: null, conexion: null,
      });
      if ("error" in r) return json({ error: "Esa semana o ese día ya está ocupado." }, 409);
    }
    if (b.accion === "liberar") {
      const fila = typeof b.id === "string" && /^[0-9a-f-]{36}$/i.test(b.id) ? await deps.db.porId(b.id) : null;
      if (!fila) return json({ error: "No encontré esa reserva." }, 404);
      if (fila.estado === "apartada" && fila.sesion) await soltar(deps, fila.id);
      else await deps.db.cambiar(fila.id, { estado: "liberada" });
    }
    // Todo el mes en curso, también lo que ya pasó: Lilly ve quién vino y el «de 4» no baja.
    const filas = (await activas(true)).sort((x, y) => x.fecha.localeCompare(y.fecha));
    return json({
      hoy: v.hoy,
      reservas: filas.map(({ id, tipo, fecha, estado, curso, nombre, correo, telefono, nota }) =>
        ({ id, tipo, fecha, estado, curso: curso ? CURSOS[curso]?.[0] ?? curso : null, nombre, correo, telefono, nota })),
    });
  }

  if (b.accion === "soltar") { await soltar(deps, b.reserva); return json({ ok: true }); }

  // ---- Cobro del depósito (50 %) ----
  const id = String(b.curso ?? "");
  const curso = CURSOS[id];
  if (!curso) return json({ error: "Clase no encontrada" }, 400);
  const [nombre, precio] = curso;
  if (b.suelta) await soltar(deps, b.suelta);

  // Sin fecha: así llama la web publicada hoy. Se mantiene hasta que se publique el calendario.
  let fecha: string | null = null, reserva: string | null = null;
  if (b.fecha !== undefined) {
    if (!esFecha(b.fecha) || !REGLAS.dias.includes(dia(b.fecha)) || b.fecha < v.desde || b.fecha > v.hasta) return json({ error: "Esa fecha no está disponible." }, 409);
    fecha = b.fecha;
    if (ocupadas(await activas(), fecha, fecha).length) return json({ error: "Esa fecha se acaba de ocupar." }, 409);
    const r = await deps.db.apartar({
      tipo: "web", fecha, curso: id, nombre: null, telefono: null, nota: null,
      expira: new Date(ahora.getTime() + MINUTOS_APARTADA * 60_000).toISOString(), conexion: await huella(req),
    });
    if ("error" in r) {
      return r.error === "demasiadas"
        ? json({ error: "Tienes otro pago sin terminar. Inténtalo en media hora o escríbeme por WhatsApp." }, 429)
        : json({ error: "Esa fecha se acaba de ocupar." }, 409);
    }
    reserva = r.id;
  }

  const p = new URLSearchParams({
    mode: "payment",
    locale: "es",
    customer_creation: "always",
    "phone_number_collection[enabled]": "true",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "usd",
    "line_items[0][price_data][unit_amount]": String(precio * 50), // 50 % en centavos
    "line_items[0][price_data][product_data][name]": `Depósito 50 % · ${nombre}`,
    "line_items[0][price_data][product_data][description]":
      (fecha ? `Tu clase: ${texto(fecha)}, ${REGLAS.hora} ` : "Reserva tu cupo. ") +
      `Total de la formación: $${precio.toLocaleString("en-US")} USD; el resto se paga el día de la clase. Depósito no reembolsable.`,
    "metadata[curso]": id,
    "metadata[formacion]": nombre,
    success_url: fecha ? `${base}/?pago=ok&curso=${id}&fecha=${fecha}#formaciones` : `${base}/?pago=ok#formaciones`,
    cancel_url: reserva ? `${base}/?pago=no&reserva=${reserva}#formaciones` : `${base}/#formaciones`,
  });
  if (fecha && reserva) {
    p.set("metadata[fecha]", fecha);
    p.set("metadata[hora]", REGLAS.hora);
    p.set("metadata[reserva]", reserva);
    p.set("expires_at", String(Math.floor(ahora.getTime() / 1000) + MINUTOS_APARTADA * 60));
  }

  const s = await deps.stripe.crear(p);
  if (!s?.url) {
    if (reserva) await deps.db.cambiar(reserva, { estado: "liberada" });
    return json({ error: "No se pudo iniciar el pago" }, 502);
  }
  if (reserva) await deps.db.cambiar(reserva, { sesion: s.id });
  return json({ url: s.url, reserva });
}
