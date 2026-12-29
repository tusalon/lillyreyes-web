// Solo para probar en el ordenador (node servidor-local.ts): la web + la agenda en memoria + un pago de mentira.
// No toca Supabase ni Stripe, y los datos se borran al apagarlo.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { manejar, type Deps } from "./agenda.ts";
import { crearBase, dbLocal, stripeFalso } from "./local.ts";

const PUERTO = 8324;
const YO = `http://localhost:${PUERTO}`;
const WEB = new URL("..", import.meta.url).pathname;
const CLAVE = "clave-local-de-prueba";
const falso = stripeFalso((s) => `${YO}/pago-de-prueba?s=${s.id}`);
const deps: Deps = { db: dbLocal(await crearBase()), stripe: falso.stripe, claveAgenda: CLAVE, esperar: async () => {} };
const TIPOS: Record<string, string> = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".mp4": "video/mp4", ".svg": "image/svg+xml" };

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", YO);
  if (url.pathname === "/fn") {
    const trozos: Buffer[] = [];
    for await (const t of req) trozos.push(t as Buffer);
    const r = await manejar(new Request(url, { method: req.method, headers: req.headers as Record<string, string>, body: trozos.length ? Buffer.concat(trozos) : undefined }), deps);
    res.writeHead(r.status, Object.fromEntries(r.headers));
    return res.end(await r.text());
  }
  if (url.pathname === "/pago-de-prueba") {
    const s = falso.sesiones[url.searchParams.get("s") ?? ""];
    if (!s) return res.writeHead(404).end("no existe");
    if (url.searchParams.get("ok")) { falso.pagar(s.id); return res.writeHead(303, { Location: s.p.get("success_url")! }).end(); }
    res.writeHead(200, { "Content-Type": TIPOS[".html"] });
    return res.end(`<meta name="viewport" content="width=device-width"><body style="font:18px system-ui;padding:30px"><h1>Pago de prueba</h1><p>No cobra nada.</p>
<p><a id="pagar" href="/pago-de-prueba?s=${s.id}&ok=1">Pagar</a></p><p><a id="volver" href="${s.p.get("cancel_url")}">Volver sin pagar</a></p>`);
  }
  const ruta = normalize(url.pathname === "/" ? "/index.html" : url.pathname);
  try {
    let cuerpo: Buffer | string = await readFile(join(WEB, ruta));
    // En local, la web llama a esta agenda en lugar de a la publicada
    if (ruta === "/cursos.js") cuerpo = cuerpo.toString() + `\n;PAGO_API = RESERVA_API = "${YO}/fn";\n`;
    res.writeHead(200, { "Content-Type": TIPOS[extname(ruta)] ?? "application/octet-stream", "Cache-Control": "no-store" });
    res.end(cuerpo);
  } catch { res.writeHead(404).end("no encontrado"); }
}).listen(PUERTO, "127.0.0.1", () => console.log(`${YO}  ·  agenda: ${YO}/agenda.html (clave de prueba: ${CLAVE})`));
