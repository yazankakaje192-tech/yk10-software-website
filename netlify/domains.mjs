// فحص الدومين: متاح ولا محجوز
// العالمي: من السجل الرسمي (RDAP)، والنتيجة أكيدة (sure)
// السوري: من DNS، لأن سجل .sy ما بيرد على الاستعلام من برّا. اسم محجوز بدون تفعيل ممكن يبيّن متاح، فمنأكده قبل الدفع
const RDAP = {
  com: 'https://rdap.verisign.com/com/v1/domain/', net: 'https://rdap.verisign.com/net/v1/domain/', org: 'https://rdap.publicinterestregistry.org/rdap/domain/',
  shop: 'https://rdap.gmoregistry.net/rdap/domain/', store: 'https://rdap.radix.host/rdap/domain/', online: 'https://rdap.radix.host/rdap/domain/', info: 'https://rdap.identitydigital.services/rdap/domain/',
};
const SY = ['com.sy', 'org.sy', 'net.sy', 'me.sy', 'co.sy', 'biz.sy', 'sy'];
// ممنوعين لحالهم تحت .sy مباشرة (بيزبطوا مع كلمة أو رقم)، والنطاقات العامة ما بتنحجز لحدا
const PLACE = 'syria damascus dimashq aleppo halab homs hama latakia lattakia tartus tartous idlib idleb daraa deraa sweida suwayda quneitra raqqa hasakah hasaka deirezzor palmyra tadmor qamishli manbij douma lebanon turkey iraq jordan egypt'.split(' ');
const PUBLIC = 'com org net edu gov mil co biz info name news tv me school teacher stud'.split(' ');

// بيرجّع { label, tld } أو null
export const parse = raw => {
  const s = String(raw).trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/[/?#].*$/, '').replace(/\.$/, '');
  const tld = [...SY, ...Object.keys(RDAP)].find(t => s.endsWith('.' + t)) || '';
  const label = tld ? s.slice(0, -tld.length - 1) : s;
  return /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])$/.test(label) ? { label, tld } : null;
};
export const isSy = tld => SY.includes(tld);

const get = (url, headers) => fetch(url, { headers, signal: AbortSignal.timeout(6000) });
// الحالة من DNS: true مسجّل، false مو موجود، null ما عرفنا
const inDns = async name => {
  for (const url of ['https://cloudflare-dns.com/dns-query', 'https://dns.google/resolve']) {
    try {
      const { Status } = await (await get(`${url}?name=${name}&type=NS`, { accept: 'application/dns-json' })).json();
      if (Status === 0) return true;
      if (Status === 3) return false;
    } catch { /* منجرّب التاني */ }
  }
  return null;
};

const cache = new Map();
export async function check(raw) {
  const p = parse(raw);
  if (!p?.tld) return { name: String(raw).slice(0, 80), state: 'bad' };
  const name = `${p.label}.${p.tld}`, old = cache.get(name);
  if (old && Date.now() - old.at < 300000) return old.r;
  let r;
  if (p.tld === 'sy' && PUBLIC.includes(p.label)) r = { name, state: 'taken', sure: true };
  else if (p.tld === 'sy' && PLACE.includes(p.label)) r = { name, state: 'special' };
  else {
    let found = null, sure = false;
    if (RDAP[p.tld]) try {
      const { status } = await get(RDAP[p.tld] + name, { accept: 'application/rdap+json' });
      if (status === 200 || status === 404) { found = status === 200; sure = true; }
    } catch { /* منرجع للـDNS */ }
    if (found === null) {
      found = await inDns(name);
      if (found) sure = true;
      else if (found === false && RDAP[p.tld]) found = null; // العالمي ما منقول متاح إلا من السجل
    }
    r = { name, state: found === null ? 'unknown' : found ? 'taken' : 'free', sure };
  }
  if (r.state !== 'unknown') { if (cache.size > 2000) cache.clear(); cache.set(name, { at: Date.now(), r }); }
  return r;
}
export const checkAll = names => Promise.all([...new Set(names)].slice(0, 16).map(check));
