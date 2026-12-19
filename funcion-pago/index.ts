// Función de Supabase «pago-lilly»: crea el cobro del depósito (50 %) en Stripe al momento.
// Vive en el proyecto de Book with Roma (uhfpwamazcqdjerwhhkf). La clave va en el secreto STRIPE_KEY_LILLY (Stripe de Lilly), nunca aquí; STRIPE_SECRET_KEY es la de Book With Roma.
// Los precios están aquí (no en la web) para que nadie pueda cambiarlos desde el navegador.
// ponytail: duplican los de cursos.js; si cambia un precio, cambiarlo en los dos sitios.

const CURSOS: Record<string, [string, number]> = {
  rusa: ["Manicura Rusa", 450],
  builder: ["Manicura Rusa y Balance con Builder Gel", 950],
  tip: ["Manicura Rusa y Extensión con Tip", 950],
  dual: ["Manicura Rusa y Dual System", 1100],
  foto: ["Fotografía profesional y edición", 250],
  contenido: ["Creación de contenido y redes sociales", 400],
  marca: ["Creación de marca personal desde cero", 500],
};
const ORIGENES = ["https://lillyreyes.com", "https://www.lillyreyes.com", "http://localhost:8322"];

Deno.serve(async (req) => {
  const origen = req.headers.get("origin") ?? "";
  const base = ORIGENES.includes(origen) ? origen : ORIGENES[0];
  const cors = {
    "Access-Control-Allow-Origin": base,
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
  const json = (b: unknown, status = 200) =>
    new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });

  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  let id = "";
  try { id = (await req.json()).curso; } catch { /* cuerpo inválido */ }
  const curso = CURSOS[id];
  if (!curso) return json({ error: "Clase no encontrada" }, 400);

  const [nombre, precio] = curso;
  const deposito = precio * 50; // 50 % en centavos
  const p = new URLSearchParams({
    mode: "payment",
    locale: "es",
    customer_creation: "always",
    "phone_number_collection[enabled]": "true",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "usd",
    "line_items[0][price_data][unit_amount]": String(deposito),
    "line_items[0][price_data][product_data][name]": `Depósito 50 % · ${nombre}`,
    "line_items[0][price_data][product_data][description]":
      `Reserva tu cupo. Total de la formación: $${precio.toLocaleString("en-US")} USD; el resto se paga el día de la clase. Depósito no reembolsable.`,
    "metadata[curso]": id,
    success_url: `${base}/?pago=ok#formaciones`,
    cancel_url: `${base}/#formaciones`,
  });

  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Deno.env.get("STRIPE_KEY_LILLY")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: p,
  });
  const s = await r.json();
  if (!r.ok) {
    console.error("Stripe:", s.error?.message);
    return json({ error: "No se pudo iniciar el pago" }, 502);
  }
  return json({ url: s.url });
});
