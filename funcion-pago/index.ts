// Función de Supabase «pago-lilly»: fechas libres, cobro del depósito (50 %) en Stripe y «Mi agenda».
// Vive en el proyecto de Book with Roma (uhfpwamazcqdjerwhhkf). Verify JWT apagado: la web la llama sin sesión.
//
//   GET                                   → { ocupadas: [fechas que no se pueden elegir] }
//   POST {curso, fecha}                   → aparta la fecha y devuelve el pago de Stripe
//   POST {accion: "soltar", reserva}      → volvió sin pagar: libera la fecha
//   POST {accion: "agenda"|"anotar"|"cerrar"|"liberar"} + cabecera x-clave → «Mi agenda» de Lilly
//
// Tabla y permisos: agenda.sql. Reglas y lógica: agenda.ts (se prueban con node prueba.ts).
// Secretos: STRIPE_KEY_LILLY (Stripe de Lilly; STRIPE_SECRET_KEY es la de Book With Roma),
//   AGENDA_CLAVE_LILLY (la clave de «Mi agenda», 12 caracteres o más). SUPABASE_URL y la clave de servicio los pone Supabase.
// Ninguna clave va escrita aquí.
import { manejar, REGLAS, type Db, type Fila, type Stripe } from "./agenda.ts";

const URL_BASE = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICIO = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

async function rest(ruta: string, init: RequestInit = {}) {
  const r = await fetch(`${URL_BASE}/rest/v1/${ruta}`, {
    ...init,
    headers: { apikey: SERVICIO, Authorization: `Bearer ${SERVICIO}`, "Content-Type": "application/json", Prefer: "return=representation" },
  });
  if (!r.ok) throw new Error(`base ${r.status}: ${(await r.text()).slice(0, 200)}`);
  return r.json();
}

const db: Db = {
  activas: (desde) => rest(`web_reservas?select=*&estado=neq.liberada&fecha=gte.${desde}&order=fecha`) as Promise<Fila[]>,
  porId: async (id) => (await rest(`web_reservas?select=*&id=eq.${encodeURIComponent(id)}`))[0] ?? null,
  apartar: (a) => rest("rpc/lilly_apartar", {
    method: "POST",
    body: JSON.stringify({
      p_tipo: a.tipo, p_fecha: a.fecha, p_curso: a.curso, p_nombre: a.nombre, p_telefono: a.telefono,
      p_nota: a.nota, p_expira: a.expira, p_tope_mes: REGLAS.topeMes, p_conexion: a.conexion,
    }),
  }),
  cambiar: async (id, cambios) => { await rest(`web_reservas?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(cambios) }); },
};

async function api(ruta: string, cuerpo?: URLSearchParams) {
  const r = await fetch(`https://api.stripe.com/v1/${ruta}`, {
    method: cuerpo ? "POST" : "GET",
    headers: { Authorization: `Bearer ${Deno.env.get("STRIPE_KEY_LILLY")}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: cuerpo,
  });
  const j = await r.json();
  if (!r.ok) console.error("Stripe:", j.error?.message);
  return r.ok ? j : null;
}
const stripe: Stripe = {
  crear: (p) => api("checkout/sessions", p),
  ver: (id) => api(`checkout/sessions/${encodeURIComponent(id)}`),
  cerrar: async (id) => !!(await api(`checkout/sessions/${encodeURIComponent(id)}/expire`, new URLSearchParams())),
};

Deno.serve(async (req) => {
  try {
    return await manejar(req, { db, stripe, claveAgenda: Deno.env.get("AGENDA_CLAVE_LILLY") ?? "" });
  } catch (e) {
    console.error(e);
    const o = req.headers.get("origin") ?? "";
    return new Response(JSON.stringify({ error: "Ahora mismo no se puede. Inténtalo de nuevo en un momento." }), {
      status: 500,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": /^https:\/\/(www\.)?lillyreyes\.com$/.test(o) ? o : "https://lillyreyes.com" },
    });
  }
});
