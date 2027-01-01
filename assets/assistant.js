// «وايكو»: مساعد الموقع. الشكل والحركة هون، والردود من netlify/functions/chat.mjs
(() => {
  const NAME = { ar: 'وايكو', en: 'Wyko' };
  const PHONE = '963992481591';
  const lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
  const T = {
    ar: {
      pops: ['اسأل المساعد الذكي ✨', 'بدك موقع لشغلك؟ اسألني', 'محتار شو بيناسبك؟ أنا بساعدك', 'فيك تمسكني وتزتني 😄', 'عندك شركة أو عيادة؟ احكيلي شو بدك'],
      ouch: ['آخ! دوّختني 😵', 'على مهلك عليي 😅'], fun: ['ويييي! كمان مرة 😄', 'هبوط ناجح ✌️'],
      tips: { prices: 'محتار بالباقة؟ خليني أرشّحلك الأنسب لميزانيتك!', khanak: 'جرّب خانك 7 أيام مجاناً.. ولا بدك متجر خاص؟', bots: 'الواتس عندك فوضى؟ شوف كيف البوت بيلمّ الطلبات لحاله!' },
      book: 'احجز', tone: ['مختصر', 'بالتفصيل'], toneL: ['طريقة الرد: مختصر وسريع. اكبس لتصير شرح بالتفصيل', 'طريقة الرد: شرح بالتفصيل. اكبس لتصير مختصر وسريع'],
      quiz: 'احزر شو بيناسب محلي؟ 🎯',
      quiz1: ['يلا نحزر، سؤالين بس. شو نوع شغلك؟', ['محل ألبسة', 'مطعم أو كافيه', 'عيادة أو صالون', 'خدمات أو شغل حر']],
      quiz2: ['تمام. وكم طلب بيجيك باليوم تقريباً؟', ['لسا عم ببلّش', 'أقل من 10', 'من 10 لـ 50', 'أكتر من 50']],
      role: 'مساعد YK10 الذكي', close: 'سكّر المحادثة', hide: 'صغّر المساعد', open: 'افتح المحادثة مع وايكو، المساعد الذكي',
      hi: 'أهلين، أنا وايكو.', sub: 'شركة أو عيادة أو مكتب؟ ولا محل أو مطعم؟ احكيلي، وبدلّك شو بيناسبك وقديش بيكلّف.',
      q: ['بدي نظام أو موقع لشركتي', 'عندي محل وبدي متجر إلكتروني', 'شو طرق الدفع عندكم؟', 'بدي مساعد ذكي متلك على واتساب'],
      // ردود الأزرار الجاهزة: من هون دغري، بدون ما نستنى الذكاء. إذا تغيّر سعر أو طريقة دفع، عدّلها هون كمان
      a: [
        ['أهلاً فيك. شو أكتر شي بدك ياه؟', ['نظام ينظّم الشغل', 'موقع يعرّف عن الشركة', 'التنين سوا']],
        ['حلو. بدك تجرّب باشتراك شهري، ولا بدك متجر خاص بتدفع سعره مرة وحدة؟', ['بدي جرّب باشتراك شهري', 'بدي متجر خاص وبدفع مرة وحدة']],
        ['شام كاش بالليرة السورية، أو سيريتل كاش.\nكاش باليد داخل دمشق وريفها.\nحوالة أو تحويل بنكي، أو عملات رقمية متل USDT.\nحجز الدومين لحاله بشام كاش بس.'],
        ['بيزبط. $35 تجهيز و$10 بالشهر، لحد 1,500 رسالة. بيعرف شغلك وأسعارك، وبيرد على زباينك حتى وإنت نايم. شو نوع شغلك؟'],
      ],
      ph: 'اكتب سؤالك...', send: 'ابعت', note: 'ذكاء اصطناعي وممكن يغلط. فريقنا بيشوف المحادثة، فلا تكتب معلومات خاصة.', fresh: 'محادثة جديدة',
      wa: 'كمّل عالواتساب', waMsg: 'مرحبا، كنت عم احكي مع وايكو بالموقع.', thinking: 'وايكو عم يفكّر',
      busy: 'في ضغط عليي هلق. جرّب بعد دقيقة، أو احكي معنا عالواتساب.', off: 'ما قدرت جاوبك هلق. احكي معنا عالواتساب ومنرد عليك.',
      limit: 'وصلنا لحد الأسئلة اليوم. كمّل معنا عالواتساب، أو ارجعلي بكرا.',
    },
    en: {
      pops: ['Ask the AI assistant ✨', 'Need a website? Ask me', "Not sure what fits? I'll help", 'You can grab me and throw me 😄', 'Run a company or clinic? Tell me what you need'],
      ouch: ["Ouch! I'm dizzy 😵", 'Easy on me 😅'], fun: ['Wheee! Again 😄', 'Perfect landing ✌️'],
      tips: { prices: "Not sure which package? I'll find the one that fits your budget!", khanak: 'Try Khanak free for 7 days, or want a store of your own?', bots: 'WhatsApp a mess? See how a bot collects the orders for you!' },
      book: 'Book', tone: ['Short', 'Detailed'], toneL: ['Reply style: short and quick. Press for detailed answers', 'Reply style: detailed. Press for short answers'],
      quiz: 'Guess what suits my shop 🎯',
      quiz1: ["Let's guess, just two questions. What kind of work do you do?", ['Clothes shop', 'Restaurant or café', 'Clinic or salon', 'Services or freelance']],
      quiz2: ['Got it. Roughly how many orders do you get a day?', ['Just starting', 'Fewer than 10', '10 to 50', 'More than 50']],
      role: 'YK10 AI assistant', close: 'Close chat', hide: 'Minimise assistant', open: 'Open a chat with Wyko, the AI assistant',
      hi: "Hi, I'm Wyko.", sub: "A company, clinic, or office? Or a shop or restaurant? Tell me, and I'll point you to what fits and what it costs.",
      q: ['I need a system or site for my company', 'I have a shop and want an online store', 'How can I pay?', 'I want an assistant like you on WhatsApp'],
      a: [
        ['Welcome. What do you need most?', ['A system to run the work', 'A site that presents the company', 'Both']],
        ['Nice. Do you want to try a monthly plan first, or a store of your own that you pay for once?', ['Try a monthly plan', 'My own store, paid once']],
        ['Sham Cash in Syrian pounds, or Syriatel Cash.\nCash in hand in Damascus and Rural Damascus.\nA money or bank transfer, or digital currency such as USDT.\nDomain booking on its own is by Sham Cash only.'],
        ['Sure. $35 to set up and $10 a month, up to 1,500 messages. It knows your work and prices, and replies to customers even while you sleep. What do you do?'],
      ],
      ph: 'Type your question...', send: 'Send', note: "AI, can make mistakes. Our team sees this chat, so don't share private details.", fresh: 'New chat',
      wa: 'Continue on WhatsApp', waMsg: 'Hi, I was chatting with Wyko on your website.', thinking: 'Wyko is thinking',
      busy: "I'm busy right now. Try again in a minute, or message us on WhatsApp.", off: "I couldn't answer just now. Message us on WhatsApp and we'll reply.",
      limit: "That's all my questions for today. Continue on WhatsApp, or come back tomorrow.",
    },
  }[lang];

  const el = (tag, cls, props = {}) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, props);
  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const X = 'M6 6l12 12M18 6L6 18', UP = 'M12 19V5M6 11l6-6 6 6';
  const waLink = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

  // ---------- الشخصية ----------
  const buddy = () => {
    const b = el('div', 'yk-b');
    b.dataset.mood = 'idle';
    b.setAttribute('aria-hidden', 'true');
    b.innerHTML = `<div class="yk-clip"><svg viewBox="0 0 96 80">
      <rect x="4" y="3" width="88" height="96" rx="20" fill="#D4AF37" stroke="#14110A" stroke-width="3"/>
      <g fill="#14110A"><circle cx="20" cy="13.5" r="3"/><circle cx="30" cy="13.5" r="3"/><circle cx="40" cy="13.5" r="3"/></g>
      <rect x="11" y="23" width="74" height="51" rx="13" fill="#14110A"/>
      <g class="yk-look"><g class="yk-eyes" fill="#F3E5AB"><rect class="yk-e1" x="31" y="33" width="9" height="21" rx="3"/><rect class="yk-e2" x="56" y="33" width="9" height="21" rx="3"/></g>
      <path class="yk-m" d="M41 63q7 5 14 0" fill="none" stroke="#F3E5AB" stroke-width="3.4" stroke-linecap="round"/></g>
    </svg></div><i></i><i></i>`;
    return b;
  };
  const mood = (b, m) => { b.dataset.mood = m; };

  // ---------- العناصر ----------
  const root = el('div', 'yk-a');
  // الشخصية الماشية: الشكل هون، والحركة بآخر الملف
  const bot = el('div', 'yk-bot');
  const card = el('button', 'yk-go', { type: 'button' });
  card.setAttribute('aria-label', T.open);
  card.setAttribute('aria-expanded', 'false');
  card.innerHTML = `<svg viewBox="0 0 120 168" aria-hidden="true">
    <ellipse class="yk-sh" cx="60" cy="163" rx="30" ry="4"/>
    <g class="yk-spin"><g class="yk-float" stroke="#14110A" stroke-width="2.6">
      <g class="yk-leg l1"><rect x="42" y="126" width="13" height="27" rx="6" fill="#B8932A"/><rect x="36" y="148" width="22" height="12" rx="6" fill="#F3E5AB"/></g>
      <g class="yk-leg l2"><rect x="65" y="126" width="13" height="27" rx="6" fill="#B8932A"/><rect x="62" y="148" width="22" height="12" rx="6" fill="#F3E5AB"/></g>
      <g class="yk-arm a1"><rect x="17" y="88" width="12" height="32" rx="6" fill="#B8932A"/><circle cx="23" cy="121" r="7.5" fill="#F3E5AB"/></g>
      <g class="yk-arm a2"><rect x="91" y="88" width="12" height="32" rx="6" fill="#B8932A"/><circle cx="97" cy="121" r="7.500" fill="#F3E5AB"/></g>
      <rect x="27" y="80" width="66" height="57" rx="18" fill="#14110A" stroke="#D4AF37"/>
      <g class="yk-front" stroke="none"><text x="60" y="114" text-anchor="middle" direction="ltr" font-size="21" font-weight="800" textLength="51" lengthAdjust="spacingAndGlyphs" fill="#E9C65A">YK10</text><path d="M44 122h32" stroke="#E9C65A" stroke-width="3" stroke-linecap="round"/></g>
      <g class="yk-head">
        <path d="M60 18V9" fill="none" stroke-width="4"/><circle class="yk-lamp" cx="60" cy="8" r="6.500"/>
        <rect x="6" y="38" width="11" height="22" rx="5" fill="#B8932A"/><rect x="103" y="38" width="11" height="22" rx="5" fill="#B8932A"/>
        <rect x="12" y="17" width="96" height="66" rx="24" fill="#D4AF37"/>
        <g class="yk-front" stroke="none"><rect x="21" y="26" width="78" height="48" rx="17" fill="#14110A"/>
          <g class="yk-face"><g class="yk-lids"><ellipse cx="43" cy="46" rx="12.500" ry="14" fill="#FFF8E1"/><ellipse cx="77" cy="46" rx="12.500" ry="14" fill="#FFF8E1"/>
            <g class="yk-pup"><circle cx="43" cy="47" r="7" fill="#14110A"/><circle cx="77" cy="47" r="7" fill="#14110A"/><circle cx="45.500" cy="44" r="2.400" fill="#fff"/><circle cx="79.500" cy="44" r="2.400" fill="#fff"/></g></g>
          <path class="yk-x1" d="M36 39l14 14M50 39l-14 14M70 39l14 14M84 39l-14 14" fill="none" stroke="#FFF8E1" stroke-width="4" stroke-linecap="round"/>
          <path class="yk-sm" d="M53 65q7 5 14 0" fill="none" stroke="#F3E5AB" stroke-width="3" stroke-linecap="round"/><ellipse class="yk-oh" cx="60" cy="66" rx="5" ry="5.500" fill="#F3E5AB"/></g></g>
      </g>
      <g class="yk-zz" stroke="none" fill="#E9C65A" font-weight="800"><text x="104" y="20" font-size="15">z</text><text x="112" y="6" font-size="20">z</text></g>
    </g></g></svg>`;
  const pop = el('div', 'yk-pop'), popText = el('span');
  popText.setAttribute('aria-hidden', 'true');
  const hide = el('button', 'yk-hide', { type: 'button', innerHTML: icon(X), title: T.hide });
  hide.setAttribute('aria-label', T.hide);
  pop.append(popText, hide);
  bot.append(card, pop);

  const panel = el('div', 'yk-panel', { id: 'yk-panel' });
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', `${NAME[lang]}، ${T.role}`);
  panel.inert = true;
  card.setAttribute('aria-controls', 'yk-panel');
  const top = el('div', 'yk-top');
  const title = el('div', 'yk-title');
  title.append(el('b', '', { textContent: NAME[lang] }), el('span', '', { textContent: T.role }));
  const fresh = el('button', 'yk-x yk-fresh', { type: 'button', innerHTML: icon('M12 5v14M5 12h14'), title: T.fresh, hidden: true });
  fresh.setAttribute('aria-label', T.fresh);
  // طريقة الرد: مختصر (الأساسي) أو بالتفصيل، وبتنبعت مع كل سؤال
  const toneB = el('button', 'yk-tone', { type: 'button' });
  let full = false; try { full = localStorage.getItem('yk-tone') === 'full'; } catch { /* التخزين مسكّر */ }
  const tone = () => {
    toneB.innerHTML = icon(full ? 'M4 6h16M4 12h16M4 18h10' : 'M4 9h16M4 15h9');
    toneB.append(el('span', '', { textContent: T.tone[+full] }));
    toneB.title = T.toneL[+full]; toneB.setAttribute('aria-label', T.toneL[+full]);
  };
  toneB.addEventListener('click', () => { full = !full; try { localStorage.setItem('yk-tone', full ? 'full' : 'short'); } catch { /* عادي */ } tone(); });
  tone();
  const shut = el('button', 'yk-x', { type: 'button', innerHTML: icon(X) });
  shut.setAttribute('aria-label', T.close);
  top.append(title, toneB, fresh, shut);

  const log = el('div', 'yk-log');
  log.setAttribute('role', 'log');
  log.tabIndex = 0;

  const form = el('form', 'yk-form');
  const chatBuddy = buddy();
  const input = el('textarea', '', { rows: 1, maxLength: 600, placeholder: T.ph });
  input.setAttribute('aria-label', T.ph);
  const send = el('button', 'yk-send', { type: 'submit', innerHTML: icon(UP), disabled: true });
  send.setAttribute('aria-label', T.send);
  form.append(chatBuddy, input, send);
  const foot = el('p', 'yk-foot', { textContent: T.note });
  panel.append(top, log, form, foot);
  root.append(bot, panel);

  // ---------- المحادثة ----------
  const KEY = 'yk-chat-' + lang;
  let chat = [], busy = false, talkTimer;
  try { chat = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { /* التخزين مسكّر */ }
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(chat)); } catch { /* عادي */ } };

  // رقم قصير لكل محادثة، لحتى تنعرف رسايلها من بعض على تلغرام
  let chatId = '';
  const newId = () => { chatId = Math.random().toString(36).slice(2, 6).padEnd(4, '0'); try { sessionStorage.setItem(KEY + '-id', chatId); } catch { /* عادي */ } };
  try { chatId = sessionStorage.getItem(KEY + '-id') || ''; } catch { /* التخزين مسكّر */ }
  if (!chatId) newId();

  // حد يومي لكل جهاز، لحتى ما يخلّص زائر واحد رصيد اليوم
  const DAILY = 25, DAY_KEY = 'yk-day';
  const today = () => new Date().toLocaleDateString('en-CA');
  const used = () => { try { const d = JSON.parse(localStorage.getItem(DAY_KEY)); return d?.day === today() ? d.n : 0; } catch { return 0; } };
  const count = () => { try { localStorage.setItem(DAY_KEY, JSON.stringify({ day: today(), n: used() + 1 })); } catch { /* التخزين مسكّر */ } };

  // روابط موقعنا وخانك بس، وأي رابط تاني بيضل اسمه بدون رابط
  const LINK = /\[([^\]\n]{1,80})\]\((\/(?!\/)[\w\-/#]*|https:\/\/khanaksy\.com\/?[\w\-/]*)\)/g;
  const OTHER = /\[([^\]\n]{1,80})\]\([^)\n]*\)/g;
  const words = (box, text, state) => text.split(/(\s+)/).forEach(w => {
    if (!w) return;
    if (/^\s+$/.test(w)) return box.append(w);
    const s = el('span', 'yk-w', { textContent: w });
    s.style.animationDelay = Math.min(state.n++ * state.step, 700) + 'ms';
    box.append(s);
  });
  const fill = (box, text, animate) => {
    if (lang === 'ar') text = text.replace(/\$(?=\d)/g, '\u200e$'); // الدولار قبل الرقم
    const state = { n: 0, step: animate ? 16 : 0 };
    text.split(/\n+/).filter(Boolean).forEach(line => {
      const p = el('p');
      let at = 0;
      const plain = s => words(p, s.replace(OTHER, '$1'), state);
      for (const m of line.matchAll(LINK)) {
        plain(line.slice(at, m.index));
        const a = el('a', '', { href: m[2] });
        if (m[2].startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
        words(a, m[1], state); p.append(a);
        at = m.index + m[0].length;
      }
      plain(line.slice(at));
      box.append(p);
    });
    if (!animate) box.classList.add('still');
    return Math.min(state.n * state.step, 700);
  };
  const bubble = (m, animate) => {
    const box = el('div', 'yk-msg ' + (m.role === 'user' ? 'me' : 'bot'));
    const ms = fill(box, m.text, animate && m.role !== 'user');
    if (m.wa) box.append(el('a', 'yk-wa', { textContent: T.wa, href: waLink(m.wa), target: '_blank', rel: 'noopener' }));
    if (m.domains) { const d = el('div', 'yk-doms'); m.domains.forEach(n => { const a = el('a', '', { href: `/syrian-domain/?d=${encodeURIComponent(n)}#book`, textContent: `${T.book} ` }); a.append(el('bdi', '', { textContent: n })); d.append(a); }); box.append(d); }
    log.append(box);
    if (m.opts) log.append(choices(m.opts));
    return { box, ms };
  };
  const choices = list => {
    const c = el('div', 'yk-opts');
    list.forEach((o, i) => { const b = el('button', '', { type: 'button', textContent: o }); b.style.setProperty('--i', i); b.addEventListener('click', () => ask(o)); c.append(b); });
    return c;
  };
  const start = () => {
    const s = el('div', 'yk-start');
    s.append(el('h2', '', { textContent: T.hi }), el('p', '', { textContent: T.sub }));
    const list = el('div', 'yk-list');
    [T.quiz, ...T.q].forEach((q, i) => {
      const b = el('button', i ? '' : 'yk-quiz', { type: 'button', textContent: q });
      b.style.setProperty('--i', i);
      b.addEventListener('click', () => ask(q));
      list.append(b);
    });
    s.append(list);
    log.append(s);
  };
  const draw = () => {
    log.replaceChildren();
    fresh.hidden = !chat.length;
    if (chat.length) chat.forEach((m, i) => bubble(i < chat.length - 1 ? { ...m, opts: null } : m)); else start();
    log.scrollTop = chat.length ? log.scrollHeight : 0;
  };
  const talk = ms => {
    clearTimeout(talkTimer);
    mood(chatBuddy, 'talk');
    talkTimer = setTimeout(() => mood(chatBuddy, 'happy'), ms);
    setTimeout(() => { if (chatBuddy.dataset.mood === 'happy') mood(chatBuddy, 'idle'); }, ms + 1600);
  };

  async function ask(text) {
    text = text.trim();
    if (!text || busy) return;
    const step = chat.at(-1)?.quiz; // لعبة «احزر»: أول سؤالين من هون، وبعدها التوصية من الذكاء
    busy = true;
    if (!chat.length) log.replaceChildren();
    log.querySelector('.yk-opts')?.remove();
    chat.push({ role: 'user', text });
    fresh.hidden = false;
    bubble(chat.at(-1));
    input.value = ''; size();
    const ready = chat.length === 1 && T.a[T.q.indexOf(text)];
    const next = text === T.quiz ? [T.quiz1, 1] : step === 1 ? [T.quiz2, 2] : ready ? [ready, 0] : null;
    if (next) {
      chat.push({ role: 'model', text: next[0][0], opts: next[0][1], quiz: next[1], local: true });
      const { ms } = bubble(chat.at(-1), true);
      talk(ms); save(); busy = false; size();
      return log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
    }
    const wait = el('div', 'yk-msg bot yk-wait', { innerHTML: '<i></i><i></i><i></i>' });
    wait.setAttribute('role', 'status'); wait.setAttribute('aria-label', T.thinking);
    log.append(wait);
    log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
    clearTimeout(talkTimer); mood(chatBuddy, 'think');

    let reply, ok = false;
    if (used() >= DAILY) reply = { role: 'model', text: T.limit };
    else try {
      const r = await fetch('/api/chat', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ lang, id: chatId, tone: full ? 'full' : 'short', quiz: step === 2, local: chat.every(m => m.role === 'user' || m.local), messages: chat.slice(-11).map(({ role, text }) => ({ role, text })) }),
      });
      if (r.ok) { const d = await r.json(); reply = { role: 'model', text: d.text, ...(d.wa ? { wa: d.wa } : {}), ...(d.opts ? { opts: d.opts } : {}), ...(d.domains ? { domains: d.domains } : {}) }; ok = Boolean(d.text); count(); }
      else { const e = await r.json().catch(() => ({})); reply = { role: 'model', text: e.error === 'daily' ? T.limit : r.status === 429 ? T.busy : T.off }; }
    } catch { /* النت مقطوع أو السيرفر ما رد */ }
    if (!ok) reply = { role: 'model', text: reply?.text || T.off, wa: `${T.waMsg}\n${text}` };

    wait.remove();
    const { box, ms } = bubble(reply, true);
    // الغلط ما منحفظه، لحتى ما يدخل بالسؤال الجاي
    if (ok) { chat.push(reply); talk(ms); } else { chat.pop(); mood(chatBuddy, 'sad'); }
    save();
    log.scrollTo({ top: box.offsetHeight > log.clientHeight - 90 ? box.offsetTop - 70 : log.scrollHeight, behavior: 'smooth' });
    busy = false; size();
  }

  // ---------- فتح وتسكير ----------
  function open() {
    if (root.classList.contains('open')) return;
    root.classList.add('open');
    panel.inert = false; bot.inert = true;
    halt(); hush(); rest();
    card.setAttribute('aria-expanded', 'true');
    mood(chatBuddy, 'happy');
    setTimeout(() => { if (chatBuddy.dataset.mood === 'happy') mood(chatBuddy, 'idle'); }, 1700);
    // عالموبايل ما منفتح الكيبورد لحاله
    (matchMedia('(hover: hover)').matches ? input : shut).focus({ preventScroll: true });
  }
  function close() {
    root.classList.remove('open');
    panel.inert = true; bot.inert = false;
    card.setAttribute('aria-expanded', 'false');
    card.focus({ preventScroll: true });
    soon(1200);
  }
  const size = () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
    send.disabled = busy || !input.value.trim();
  };
  let dropped = false; // كانت مسكة وزتّة، مو كبسة
  card.addEventListener('click', () => { if (!dropped) open(); });
  // أي زر عليه data-wyko بيفتح المحادثة
  document.querySelectorAll('[data-wyko]').forEach(b => { b.hidden = false; b.addEventListener('click', open); });
  shut.addEventListener('click', close);
  fresh.addEventListener('click', () => { if (busy) return; chat = []; newId(); save(); draw(); mood(chatBuddy, 'happy'); input.focus(); });
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });
  input.addEventListener('input', () => { size(); if (!busy) mood(chatBuddy, input.value ? 'read' : 'idle'); });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(input.value); }
  });
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) close(); });

  // عيون وايكو جوّا المحادثة بتلحق الماوس
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    let queued = false;
    addEventListener('pointermove', e => {
      if (queued || !root.classList.contains('open')) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const b = chatBuddy, r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160);
        b.style.setProperty('--ex', (dx / d * 9 * k).toFixed(1) + 'px');
        b.style.setProperty('--ey', (dy / d * 6 * k).toFixed(1) + 'px');
      });
    }, { passive: true });
  }

  // لما يطلع كيبورد الموبايل، اللوحة بتصغر بدل ما تتغطى
  if (window.visualViewport) {
    const fit = () => {
      panel.style.setProperty('--vh', visualViewport.height + 'px');
      panel.style.setProperty('--kb', Math.max(0, innerHeight - visualViewport.height - visualViewport.offsetTop) + 'px');
    };
    visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); fit();
  }

  // ---------- الشخصية الماشية: على أرض الشاشة، إلا إذا الزائر مسكها وزتها ----------
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), touch = matchMedia('(hover: none)');
  const flag = (c, on) => bot.classList.toggle(c, on), is = c => bot.classList.contains(c), one = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let still = false; try { still = Boolean(sessionStorage.getItem('yk-small')); } catch { /* التخزين مسكّر */ }
  let x = 0, y = 0, rot = 0, goal = 0, speed = 0, frame = 0, last = 0, plan = 0, aimTimer = 0, trickTimer = 0, popTimer = 0, scrollTimer = 0;
  let near = false, moving = false, talking = false, fly = false, held = null, seen = 0, mouseX = null, list = [], W = 84, H = 118, popW = 0;
  const M = 8, vw = () => document.documentElement.clientWidth;
  const off = () => root.classList.contains('open') || document.hidden || is('away');
  const place = () => {
    const left = clamp(x + W / 2 - popW / 2, M, vw() - popW - M);
    pop.style.left = (left - x).toFixed(1) + 'px';
    pop.style.setProperty('--tail', clamp(x + W / 2 - left, 20, popW - 20).toFixed(1) + 'px');
    return left;
  };
  const put = () => {
    bot.style.setProperty('--x', x.toFixed(1) + 'px'); bot.style.setProperty('--y', y.toFixed(1) + 'px'); bot.style.setProperty('--rot', rot.toFixed(1) + 'deg');
    if (talking) place();
  };

  // حدود المشي: جوّا الشاشة، وبدون زر الواتساب العائم
  const range = w => {
    let a = M, b = vw() - w - M;
    const f = document.getElementById('floating-wa')?.getBoundingClientRect();
    if (f?.width) { if (f.left < vw() / 2) a = Math.max(a, f.right + 12); else b = Math.min(b, f.left - w - 12); }
    return [a, Math.max(a, b)];
  };
  // الأماكن الفاضية: يلي ما فيها زر أو رابط أو خانة وراه
  const TAP = 'a[href], button, video, input, select, textarea, [role="button"], .ds-r li > *';
  const taps = (top, bottom) => [...document.querySelectorAll(TAP)].filter(n => !root.contains(n) && n.id !== 'floating-wa').map(n => [n, n.getBoundingClientRect()])
    .filter(([n, r]) => r.width && r.height && r.top < bottom && r.bottom > top && (!n.checkVisibility || n.checkVisibility({ opacityProperty: true, visibilityProperty: true }))).map(([, r]) => r);
  const gaps = (w, h) => {
    let free = [range(w)];
    taps(innerHeight - h - 8, innerHeight).forEach(r => { const p = r.left - w - 6, q = r.right + 6; free = free.flatMap(([a, b]) => (q <= a || p >= b ? [[a, b]] : [...(p > a ? [[a, p]] : []), ...(q < b ? [[q, b]] : [])])); });
    return free;
  };
  const inside = v => list.some(([a, b]) => v >= a - 1 && v <= b + 1);
  const closest = v => list.map(([a, b]) => clamp(v, a, b)).reduce((p, c) => (Math.abs(c - v) < Math.abs(p - v) ? c : p));

  const TRICKS = { spin: 1250, jump: 1000, dance: 2100 };
  const rest = () => { clearTimeout(trickTimer); [...Object.keys(TRICKS), 'sleep', 'dizzy'].forEach(c => flag(c, false)); };
  const trick = (name = one(Object.keys(TRICKS))) => { rest(); flag(name, true); trickTimer = setTimeout(() => flag(name, false), TRICKS[name]); };
  const halt = () => { if (!fly) { cancelAnimationFrame(frame); frame = 0; } speed = 0; ['walk', 'run', 'hop'].forEach(c => flag(c, false)); };

  // المشي: كل ما كان الهدف أبعد بيسرّع. hop: عم يقطع من فوق زر، فالكبسة بتوصل للزر مو إله
  const step = now => {
    const dt = Math.min(.05, (now - last) / 1000), d = goal - x, far = Math.abs(d); last = now;
    const hop = !inside(x), top = hop ? 340 : Date.now() - seen < 6000 && !touch.matches ? clamp(far * 2.4, 60, 420) : touch.matches && Date.now() - seen < 3000 ? 150 : 46;
    speed += (top - speed) * Math.min(1, dt * 9);
    if (far <= speed * dt + .5) { x = goal; put(); halt(); if (Date.now() - seen > 2500) look(0, 0, 1); return soon(1600 + Math.random() * 2600); }
    x += Math.sign(d) * speed * dt; flag('hop', hop); put();
    frame = requestAnimationFrame(step);
  };
  const run = to => {
    goal = to;
    if (calm.matches) { x = to; return put(); }
    const dir = Math.sign(to - x) || 1;
    bot.style.setProperty('--dir', dir);
    if (Date.now() - seen > 2500) look(dir * 300, 0, 300);
    if (Math.abs(to - x) > 150 && Date.now() - seen < 6000) flag('run', true);
    if (is('walk')) return;
    rest(); flag('walk', true); last = performance.now(); cancelAnimationFrame(frame); frame = requestAnimationFrame(step);
  };
  // بيلحق الماوس أو مكان اللمسة، وبيوقف بأقرب مكان فاضي إله
  const chase = () => {
    aimTimer = 0;
    if (mouseX === null || off() || moving || held || fly || still || near || calm.matches) return;
    list = gaps(W, H);
    if (!list.length) return soon(0);
    flag('duck', false); flag('gone', false);
    const to = closest(mouseX - W / 2);
    if (Math.abs(to - x) > 24) run(to);
  };
  // وهو واقف. إذا ضيّق المكان بيصغر، وإذا الأزرار ماخدة كل العرض بيختفي لحد ما يفضى مكان
  const act = () => {
    if (off() || moving || held || fly || is('hop')) return soon(900);
    list = gaps(W, H);
    const duck = !list.length || still;
    flag('duck', duck);
    if (!duck) flag('gone', false);
    if (duck) {
      // الصغير واقف على يمين مكانه، وعرضه أكتر من النص بشوي
      const spots = gaps(W * .55, H * .5).flat().map(v => v - W * .45), end = range(W)[1];
      halt(); flag('gone', !spots.length);
      if (spots.length) { x = spots.reduce((p, c) => (Math.abs(c - end) < Math.abs(p - end) ? c : p)); put(); }
      return soon(1500);
    }
    if (!inside(x)) return run(closest(x));
    if (near || talking || is('walk')) return soon(900);
    if (calm.matches) return;
    const idle = Date.now() - seen;
    if (!touch.matches && mouseX !== null) { // الماوس واقف: بيرجع لعنده، وبيتسلّى مكانه، وإذا طوّل بينام
      const to = closest(mouseX - W / 2);
      if (Math.abs(to - x) > 24) return run(to);
      if (idle > 45000) { if (!is('sleep')) { rest(); flag('sleep', true); look(0, 60, 60); } return soon(3000); }
      if (Math.random() < .5) trick();
      return soon(4200 + Math.random() * 4000);
    }
    const [a, b] = list.find(([p, q]) => x >= p - 1 && x <= q + 1), reach = Math.min(b - a, 340);
    if (Math.random() < .35 || reach < 30) { trick(); return soon(3600); }
    let to = x + (Math.random() < .5 ? -1 : 1) * reach * (.35 + Math.random() * .65);
    if (to < a || to > b) to = x - (to - x);
    run(clamp(to, a, b));
  };
  const soon = ms => { clearTimeout(plan); plan = setTimeout(act, ms); };

  // الراس والعيون بيلحقوا الماوس أو الإصبع
  const look = (dx, dy, d) => {
    const k = Math.min(1, d / 170), s = d || 1, u = dx / s * k, v = dy / s * k;
    [['--ex', u * 5, 'px'], ['--ey', v * 6, 'px'], ['--hx', u * 4, 'px'], ['--hy', v * 2.5, 'px'], ['--hr', u * 7, 'deg']].forEach(([p, n, unit]) => bot.style.setProperty(p, n.toFixed(1) + unit));
  };
  let point = null, calmDown = 0;
  const follow = () => {
    const e = point; point = null;
    if (!e || off() || held || fly || calm.matches) return;
    const dx = e.clientX - (x + W / 2), dy = e.clientY - (innerHeight - H * .65);
    if (is('sleep')) { rest(); trick('jump'); }
    seen = Date.now(); mouseX = e.clientX; look(dx, dy, Math.hypot(dx, dy));
    // وصل لعنده: بيوقف لينكبس أو ينمسك بسهولة
    near = Math.abs(dx) < W / 2 + 40 && e.clientY > innerHeight - H - 70;
    if (near && !is('hop')) { halt(); soon(900); }
    if (!aimTimer) aimTimer = setTimeout(chase, 110);
    clearTimeout(calmDown);
    // الإصبع بيختفي بعد اللمسة، فما في حركة تانية لتخبرنا إنه بعد
    if (e.pointerType !== 'mouse') calmDown = setTimeout(() => { near = false; look(0, 0, 1); }, 2600);
  };
  ['pointermove', 'pointerdown'].forEach(t => addEventListener(t, e => { if (!point) requestAnimationFrame(follow); point = e; }, { passive: true }));
  document.documentElement.addEventListener('pointerleave', () => { near = false; });
  card.addEventListener('focus', () => { if (card.matches(':focus-visible')) { near = true; halt(); soon(900); } });
  card.addEventListener('blur', () => { near = false; });

  // ---------- المسك والزتّ ----------
  const roof = () => -(innerHeight - H - 16);
  card.addEventListener('pointerdown', e => { if (e.button === 0 && !fly) held = { id: e.pointerId, ox: e.clientX - x, oy: e.clientY - y, sx: e.clientX, sy: e.clientY, on: false, path: [] }; });
  // عالصفحة كلها مو عليه بس، لأن السحبة السريعة بتطلع برّاه قبل ما نمسكه
  addEventListener('pointermove', e => {
    if (!held || e.pointerId !== held.id) return;
    if (!held.on) {
      if (Math.hypot(e.clientX - held.sx, e.clientY - held.sy) < 7) return;
      held.on = true; try { card.setPointerCapture(e.pointerId); } catch { /* الإصبع انرفع */ } halt(); hush(); rest(); flag('held', true); flag('duck', false);
    }
    const nx = clamp(e.clientX - held.ox, M, vw() - W - M), ny = clamp(e.clientY - held.oy, roof(), 0);
    rot += (clamp((nx - x) * 2.2, -32, 32) - rot) * .25;
    x = nx; y = ny; put();
    held.path.push([performance.now(), x, y]); while (held.path.length > 2 && held.path.at(-1)[0] - held.path[0][0] > 90) held.path.shift();
  });
  const release = () => {
    const h = held; held = null;
    if (!h?.on) return;
    dropped = true; setTimeout(() => { dropped = false; }, 60);
    flag('held', false); near = false; seen = Date.now();
    if (calm.matches) { y = rot = 0; put(); return soon(600); }
    const [t0, x0, y0] = h.path[0] || [0, x, y], dt = (performance.now() - t0) / 1000, quick = h.path.length > 1 && dt < .25;
    let vx = quick ? clamp((x - x0) / dt, -2400, 2400) : 0, vy = quick ? clamp((y - y0) / dt, -2600, 2600) : 0, hit = 0;
    fly = true; flag('fly', true); last = performance.now();
    const drop = now => {
      const d = Math.min(.032, (now - last) / 1000), end = vw() - W - M; last = now;
      vy += 2900 * d; x += vx * d; y += vy * d; rot += clamp(vx * .55, -620, 620) * d;
      if (x < M || x > end) { x = clamp(x, M, end); vx *= -.62; }
      if (y < roof()) { y = roof(); vy = Math.abs(vy) * .4; }
      if (y >= 0) {
        y = 0; hit = Math.max(hit, vy);
        if (vy > 330) { vy *= -.42; vx *= .7; } else return land(hit);
      }
      put(); frame = requestAnimationFrame(drop);
    };
    cancelAnimationFrame(frame); frame = requestAnimationFrame(drop);
  };
  // بيوقف على رجليه من أقرب جهة، وإذا الوقعة قوية بيدوخ
  const land = hit => {
    rot = ((rot + 180) % 360 + 360) % 360 - 180; put(); void card.offsetWidth;
    fly = false; frame = 0; flag('fly', false); rot = 0; put();
    if (hit > 1500) { flag('dizzy', true); trickTimer = setTimeout(() => flag('dizzy', false), 1900); shout(one(T.ouch)); }
    else if (hit > 700) { trick('jump'); shout(one(T.fun)); }
    soon(2000);
  };
  addEventListener('pointerup', release); addEventListener('pointercancel', release);

  // وقت التمرير بيصغر وبيوقف، وبعدها بيشوف إذا واقف على زر
  addEventListener('scroll', () => {
    if (held || fly) return;
    if (!moving) { moving = true; rest(); flag('tiny', true); halt(); }
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => { moving = false; flag('tiny', false); soon(250); }, 260);
  }, { passive: true });
  const fit = () => { W = card.offsetWidth; H = card.offsetHeight; };
  addEventListener('resize', () => { if (fly) return; fit(); const [a, b] = range(W); x = clamp(x, a, b); halt(); put(); soon(600); });
  // الزبون عم يكتب بنموذج الصفحة عالموبايل: ما منوقف فوق الكيبورد
  document.addEventListener('focusin', e => flag('away', touch.matches && !root.contains(e.target) && e.target.matches('input:not([type=checkbox], [type=radio], [type=file]), textarea')));
  document.addEventListener('focusout', () => flag('away', false));

  // ---------- الرسائل: بعد 3 ثواني، وبعدها كل 20 ثانية، وكل وحدة 4 ثواني ----------
  let tip = '', told = [], turn = 0; try { told = JSON.parse(sessionStorage.getItem('yk-tips')) || []; } catch { /* التخزين مسكّر */ }
  const hush = () => { clearTimeout(popTimer); talking = false; flag('say', false); };
  const shout = (text, ms = 1900) => {
    if (off() || still) return;
    clearTimeout(popTimer); popText.textContent = text; popW = pop.offsetWidth; talking = true; place(); flag('say', true);
    popTimer = setTimeout(hush, ms);
  };
  const speak = (tries = 0) => {
    if (off() || still || is('duck') || held || fly || talking) return;
    popText.textContent = tip || T.pops[turn % T.pops.length]; popW = pop.offsetWidth;
    // إذا الفقاعة رح تغطي زر، منستنى شوي
    const left = place(), r = pop.getBoundingClientRect();
    if (moving || taps(r.top, r.bottom).some(t => t.left < left + popW && t.right > left)) { if (tries < 10) popTimer = setTimeout(speak, 1000, tries + 1); return; }
    if (is('sleep')) rest();
    const text = popText.textContent;
    if (tip) tip = ''; else turn++;
    shout(text, 4000);
  };
  pop.addEventListener('click', e => { if (!hide.contains(e.target)) open(); });
  hide.addEventListener('click', () => {
    still = true; try { sessionStorage.setItem('yk-small', '1'); } catch { /* عادي */ }
    hush(); near = false; act(); card.focus({ preventScroll: true });
  });
  // كل قسم بالرئيسية إله تلميح، وبيطلع بالرسالة الجاية مرة وحدة
  const spots = new Map([['prices', '.pr-tiers'], ['bots', '.bx-g.two'], ['khanak', '.kh']].map(([k, q]) => [document.querySelector(q), k]).filter(([n]) => n));
  const io = new IntersectionObserver(es => es.forEach(e => {
    const k = spots.get(e.target);
    if (!e.isIntersecting || told.includes(k)) return;
    told.push(k); try { sessionStorage.setItem('yk-tips', JSON.stringify(told)); } catch { /* عادي */ }
    tip = T.tips[k];
  }), { rootMargin: '-40% 0px -40% 0px' });
  spots.forEach((k, n) => io.observe(n));

  document.body.append(root);
  draw(); size();
  fit(); x = range(W)[1]; put();
  setTimeout(() => { root.classList.add('in'); act(); }, 900);
  setTimeout(() => { speak(); if (!calm.matches) setInterval(speak, 20000); }, 3000);
})();
