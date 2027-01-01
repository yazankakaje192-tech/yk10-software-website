// معاينة الموقع مع وايكو على جهازك:
//   node tools/dev.mjs          تشغيل بس
//   node tools/dev.mjs --key    بيفتح ملف المفتاح لتلصقه، وبعدها بيشغّل الموقع
//   node tools/dev.mjs --telegram    بيفتح ملف التلغرام، وبيبعتلك رسالة تجربة
// المفتاح محفوظ برّا مجلد الموقع لحتى ما ينتشر بالغلط: C:\Users\<اسمك>\.yk10-gemini-key.txt
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { readFileSync, writeFileSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { homedir } from 'node:os';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const KEY_FILE = join(homedir(), '.yk10-gemini-key.txt');
const fromEnv = process.env.GEMINI_API_KEY;
// بينقرا مع كل سؤال، فإذا غيّرت المفتاح ما بدها إعادة تشغيل
const loadKey = () => {
  try { process.env.GEMINI_API_KEY = fromEnv || readFileSync(KEY_FILE, 'utf8').replace(/[\s\uFEFF"']/g, ''); } catch { /* بدون مفتاح */ }
  return Boolean(process.env.GEMINI_API_KEY);
};
// التلغرام: ملف برّا مجلد الموقع، سطر للتوكن وسطر للرقم
const TG_FILE = join(homedir(), '.yk10-telegram.txt');
const loadTelegram = () => {
  try {
    const t = readFileSync(TG_FILE, 'utf8');
    process.env.TELEGRAM_BOT_TOKEN = t.match(/\d{6,}:[\w-]{30,}/)?.[0] || '';
    process.env.TELEGRAM_CHAT_ID = t.match(/^\s*ID\s*=\s*(-?\d+)/mi)?.[1] || '';
  } catch { /* بدون تلغرام */ }
  return Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
};
if (process.argv.includes('--telegram')) {
  try { writeFileSync(TG_FILE, 'TOKEN=\r\nID=\r\n', { flag: 'wx' }); } catch { /* الملف موجود من قبل */ }
  console.log('الصق التوكن بعد TOKEN= والرقم بعد ID=، احفظ (Ctrl+S)، وسكّر المفكرة.');
  spawnSync('notepad.exe', [TG_FILE]);
  if (!loadTelegram()) { console.log('في شي ناقص أو مو مزبوط. شغّل الأمر مرة تانية.'); process.exit(1); }
  const { notify } = await import('../netlify/telegram.mjs');
  const ok = await notify('✅ تم الربط. من هون بتوصلك طلبات الموقع ومحادثات وايكو.');
  console.log(ok ? 'زبطت! شوف الرسالة على تلغرام.' : 'ما انبعتت. تأكد من التوكن والرقم، وإنك كابس Start بالبوت.');
  process.exit(ok ? 0 : 1);
}
const withKey = process.argv.includes('--key');
if (withKey) {
  try { writeFileSync(KEY_FILE, '', { flag: 'wx' }); } catch { /* الملف موجود من قبل */ }
  console.log('الصق المفتاح بالمفكرة، احفظ (Ctrl+S)، وسكّرها.');
  spawnSync('notepad.exe', [KEY_FILE]);
  if (!loadKey()) { console.log('الملف فاضي. شغّل الأمر مرة تانية والصق المفتاح.'); process.exit(1); }
  console.log('المفتاح انحفظ.');
}
const API = {
  '/api/chat': (await import('../netlify/functions/chat.mjs')).default,
  '/api/lead': (await import('../netlify/functions/lead.mjs')).default,
};
API['/api/domain'] = API['/api/book'] = API['/api/lead'];
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 4179;
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.txt': 'text/plain', '.xml': 'application/xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };

const URL_ = `http://localhost:${PORT}`;
const openSite = () => { if (withKey) spawn('cmd', ['/c', 'start', '', URL_], { stdio: 'ignore', detached: true }).unref(); };
createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  if (API[url.pathname]) {
    loadKey(); loadTelegram();
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const r = await API[url.pathname](new Request(url, { method: req.method, headers: req.headers, ...(chunks.length ? { body: Buffer.concat(chunks) } : {}) }));
    res.writeHead(r.status, Object.fromEntries(r.headers));
    return res.end(await r.text());
  }
  let file = normalize(join(ROOT, decodeURIComponent(url.pathname)));
  try {
    if (!(file + sep).startsWith(ROOT + sep) || /[\\/](\.|tools|netlify)/.test(file.slice(ROOT.length))) throw 0;
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file), type = TYPES[extname(file)] || 'application/octet-stream';
    res.writeHead(200, { 'content-type': type + (/text|xml/.test(type) ? '; charset=utf-8' : ''), 'cache-control': 'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(await readFile(join(ROOT, '404.html')));
  }
}).on('error', e => {
  if (e.code !== 'EADDRINUSE') throw e;
  console.log(`الموقع شغّال أصلاً: ${URL_}`);
  openSite();
}).listen(PORT, '127.0.0.1', () => {
  console.log(`${URL_} · المفتاح: ${loadKey() ? 'موجود' : 'مو موجود'}`);
  openSite();
});
