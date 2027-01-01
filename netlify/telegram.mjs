// بيبعت إشعار لصاحب الموقع على تلغرام. التوكن ورقم المحادثة بـNetlify بس، وما بينكتبوا بأي ملف هون:
// TELEGRAM_BOT_TOKEN و TELEGRAM_CHAT_ID
async function call(method, make, ms) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim(), chat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chat) { console.error('TELEGRAM_BOT_TOKEN أو TELEGRAM_CHAT_ID ناقص بإعدادات Netlify'); return false; }
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', ...make(chat), signal: AbortSignal.timeout(ms) });
    if (!r.ok) console.error('Telegram:', r.status, (await r.json().catch(() => ({}))).description);
    return r.ok;
  } catch (e) { console.error('Telegram:', e.name); return false; } // بدون الرابط، لأن التوكن جوّاه
}
export const notify = (text, silent = false) => call('sendMessage', chat => ({
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ chat_id: chat, text: text.slice(0, 4000), disable_notification: silent, link_preview_options: { is_disabled: true } }),
}), 6000);
// ملفين أو أكتر برسالة وحدة: يا بيوصلوا كلهم مع النص، يا ما بيوصل شي. files: [{ name, blob }]
export const sendDocs = (caption, files) => call('sendMediaGroup', chat => {
  const f = new FormData();
  f.set('chat_id', chat);
  f.set('media', JSON.stringify(files.map((x, i) => ({ type: 'document', media: `attach://f${i}`, ...(i === files.length - 1 ? { caption: caption.slice(0, 1020) } : {}) }))));
  files.forEach((x, i) => f.set(`f${i}`, x.blob, x.name));
  return { body: f };
}, 25000);
