/** Local API server for development: serves api/*.ts handlers on :8787 (Vite proxies /api to it). */
import { createServer } from 'node:http';
import { POST as reasoning } from '../api/reasoning';
import { POST as investment } from '../api/investment';
import { POST as regulation } from '../api/regulation';

const PORT = Number(process.env.API_PORT || 8787);
const routes: Record<string, (req: Request) => Promise<Response>> = { '/api/reasoning': reasoning, '/api/investment': investment, '/api/regulation': regulation };

createServer(async (nreq, nres) => {
  const handler = routes[(nreq.url || '').split('?')[0]];
  if (!handler || nreq.method !== 'POST') { nres.statusCode = 404; nres.end('{"error":"not_found"}'); return; }
  const chunks: Buffer[] = [];
  for await (const c of nreq) chunks.push(c as Buffer);
  const headers = new Headers();
  for (const [k, v] of Object.entries(nreq.headers)) if (typeof v === 'string') headers.set(k, v);
  const res = await handler(new Request(`http://localhost${nreq.url}`, { method: 'POST', headers, body: Buffer.concat(chunks) }));
  nres.statusCode = res.status;
  res.headers.forEach((v, k) => nres.setHeader(k, v));
  nres.end(await res.text());
}).listen(PORT, () => console.log(`API dev server on http://localhost:${PORT} (DEV_AUTH_BYPASS=${process.env.DEV_AUTH_BYPASS === 'true'})`));
