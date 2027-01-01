// طلبات نموذج التواصل: بتوصل دغري على تلغرام
import { notify } from '../telegram.mjs';

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const MAX = { name: 100, phone: 40, service: 100, details: 2500 };

export default async req => {
  if (req.method !== 'POST') return json(405, { error: 'method' });
  // بس من موقعنا
  if ((req.headers.get('origin') || '').replace(/^https?:\/\//, '') !== new URL(req.url).host) return json(403, { error: 'origin' });

  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'json' }); }
  if (body?.['bot-field']) return json(200, { ok: true }); // روبوت سبام
  const f = Object.fromEntries(Object.entries(MAX).map(([k, n]) => [k, typeof body?.[k] === 'string' ? body[k].trim().slice(0, n) : '']));
  if (!f.name || !f.phone || !f.service) return json(400, { error: 'fields' });

  const ok = await notify(`📩 طلب جديد من الموقع\n\nالاسم: ${f.name}\nالرقم: ${f.phone}\nالخدمة: ${f.service}${f.details ? `\n\nالتفاصيل:\n${f.details}` : ''}`);
  return json(ok ? 200 : 502, { ok });
};

export const config = { path: '/api/lead', rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
