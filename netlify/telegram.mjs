// بيبعت إشعار لصاحب الموقع على تلغرام. التوكن ورقم المحادثة بـNetlify بس، وما بينكتبوا بأي ملف هون:
// TELEGRAM_BOT_TOKEN و TELEGRAM_CHAT_ID
export async function notify(text, silent = false) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim(), chat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chat) { console.error('TELEGRAM_BOT_TOKEN أو TELEGRAM_CHAT_ID ناقص بإعدادات Netlify'); return false; }
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text: text.slice(0, 4000), disable_notification: silent, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) console.error('Telegram:', r.status, (await r.json().catch(() => ({}))).description);
    return r.ok;
  } catch (e) { console.error('Telegram:', e.name); return false; } // بدون الرابط، لأن التوكن جوّاه
}
