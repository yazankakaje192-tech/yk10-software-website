// نموذج التواصل + فحص الدومين + طلب حجز الدومين.
// التلاتة بوظيفة وحدة، لأن خطة Netlify المجانية بتعطي حدّين بس (rateLimit) لكل الموقع: هون وبـ chat.mjs
import { notify, sendDocs } from '../telegram.mjs';
import { parse, isSy, check, checkAll } from '../domains.mjs';

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const str = (v, n) => (typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, n) : '');

// حد أخف للطلبات: 5 بالدقيقة لكل زائر (البحث بيستخدم حد الوظيفة كله)
const hits = new Map();
const tooMany = ip => {
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 60000);
  list.push(now); if (hits.size > 500) hits.clear(); hits.set(ip, list);
  return list.length > 5;
};

async function lead(req) {
  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'json' }); }
  if (body?.['bot-field']) return json(200, { ok: true }); // روبوت سبام
  const details = typeof body?.details === 'string' ? body.details.trim().slice(0, 2500) : '';
  const f = { name: str(body?.name, 100), phone: str(body?.phone, 40), service: str(body?.service, 100) };
  if (!f.name || !f.phone || !f.service) return json(400, { error: 'fields' });
  const ok = await notify(`📩 طلب جديد من الموقع\n\nالاسم: ${f.name}\nالرقم: ${f.phone}\nالخدمة: ${f.service}${details ? `\n\nالتفاصيل:\n${details}` : ''}`);
  return json(ok ? 200 : 502, { ok });
}

async function search(req) {
  let q;
  try { ({ q } = await req.json()); } catch { return json(400, { error: 'json' }); }
  if (typeof q !== 'string' || q.length > 120) return json(400, { error: 'name' });
  const p = parse(q.replace(/\s+/g, ''));
  if (!p) return json(400, { error: /[\u0600-\u06FF]/.test(q) ? 'arabic' : 'name' });
  return json(200, { results: await checkAll([...(p.tld ? [p.tld] : []), 'sy', 'com.sy', 'com', 'net', 'org'].map(t => `${p.label}.${t}`)) });
}

// الأوراق بتنبعت دغري عالتلغرام، وما بتنحفظ بالموقع ولا بالسجلات
const KINDS = [['jpg', [0xFF, 0xD8, 0xFF]], ['png', [0x89, 0x50, 0x4E, 0x47]], ['pdf', [0x25, 0x50, 0x44, 0x46]]];
const paper = async (file, name) => {
  if (!(file instanceof Blob) || file.size < 2000 || file.size > 4.3e6) return null;
  const head = new Uint8Array(await file.slice(0, 4).arrayBuffer());
  const kind = KINDS.find(([, sig]) => sig.every((b, i) => head[i] === b));
  return kind ? { name: `${name}.${kind[0]}`, blob: new Blob([file], { type: kind[0] === 'pdf' ? 'application/pdf' : `image/${kind[0] === 'jpg' ? 'jpeg' : 'png'}` }) } : null;
};
async function book(req) {
  if (Number(req.headers.get('content-length')) > 5.8e6) return json(413, { error: 'size' });
  let d;
  try { d = await req.formData(); } catch { return json(400, { error: 'form' }); }
  if (d.get('bot-field')) return json(200, { ok: true });
  const org = d.get('kind') === 'org', v = (k, n = 80) => str(d.get(k), n);
  const p = parse(v('domain', 80));
  if (!p || !isSy(p.tld)) return json(400, { error: 'domain' });
  const f = { first: v('first'), family: v('family'), gov: v('gov', 40), city: v('city', 60), street: v('street', 160), email: v('email', 100), phone: v('phone', 30), org: org ? v('org', 120) : '-' };
  if (Object.values(f).some(x => !x) || !/^\S+@\S+\.\S+$/.test(f.email) || f.phone.replace(/\D/g, '').length < 9 || d.get('agree') !== 'yes') return json(400, { error: 'fields' });
  const files = await Promise.all(org ? [paper(d.get('reg'), 'reg'), paper(d.get('doc'), 'official-doc')] : [paper(d.get('front'), 'id-front'), paper(d.get('back'), 'id-back')]);
  if (files.some(x => !x)) return json(400, { error: 'files' });

  const c = await check(`${p.label}.${p.tld}`);
  if (c.state === 'taken' || c.state === 'special') return json(409, { error: c.state });
  const ref = 'D-' + Array.from(crypto.getRandomValues(new Uint8Array(5)), b => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b % 31]).join('');
  const wa = f.phone.replace(/\D/g, '').replace(/^00/, '').replace(/^0?9(?=\d{8}$)/, '9639');
  const ok = await sendDocs([
    `🌐 طلب حجز دومين #${ref.replace('-', '_')}`, '', `الدومين: ${c.name}`, org ? `جهة: ${f.org} (${d.get('regkind') === 'licence' ? 'ترخيص' : 'سجل تجاري'})` : 'فرد',
    `${org ? 'المسؤول' : 'الاسم'}: ${f.first} ${f.family}`, `العنوان: ${f.gov}، ${f.city}، ${f.street}`, `البريد: ${f.email}`, `الرقم: ${f.phone}`, '', `واتساب: https://wa.me/${wa}`,
    ...(c.state === 'unknown' ? ['⚠️ ما قدرنا نفحص الاسم، افحصه قبل الدفع'] : []),
  ].join('\n'), files);
  return json(ok ? 200 : 502, ok ? { ok, ref, domain: c.name } : { error: 'send' });
}

export default async (req, context) => {
  if (req.method !== 'POST') return json(405, { error: 'method' });
  const url = new URL(req.url);
  // بس من موقعنا
  if ((req.headers.get('origin') || '').replace(/^https?:\/\//, '') !== url.host) return json(403, { error: 'origin' });
  if (url.pathname === '/api/domain') return search(req);
  if (tooMany(context?.ip || 'local')) return json(429, { error: 'busy' });
  return url.pathname === '/api/book' ? book(req) : lead(req);
};

export const config = { path: ['/api/lead', '/api/domain', '/api/book'], rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
