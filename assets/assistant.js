// «وايكو»: مساعد الموقع. الشكل والحركة هون، والردود من netlify/functions/chat.mjs
(() => {
  const NAME = { ar: 'وايكو', en: 'Wyko' };
  const PHONE = '963992481591';
  const lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
  const T = {
    ar: {
      ask: 'اسأل وايكو', hint: 'بيعرف شغلنا وأسعارنا', hintPrices: 'محتار شو بدك؟ اسألني', hintProjects: 'بدك شي متل هدول؟',
      role: 'مساعد YK10 الذكي', close: 'سكّر المحادثة', hide: 'صغّر المساعد', open: 'افتح المحادثة مع وايكو، المساعد الذكي',
      hi: 'أهلين، أنا وايكو.', sub: 'احكيلي عن شغلك، وبدلّك شو بيناسبك وقديش بيكلّف.',
      q: ['بدي موقع لشغلي', 'بدي بوت يرد عني', 'كم الأسعار؟', 'متجر خاص ولا خانك؟'], direct: 'أو احكي معنا عالواتساب',
      ph: 'اكتب سؤالك...', send: 'ابعت', note: 'ذكاء اصطناعي وممكن يغلط. المحادثة بتوصل لفريقنا، فلا تكتب معلومات خاصة.', human: 'احكي مع إنسان', fresh: 'محادثة جديدة',
      wa: 'كمّل عالواتساب', waMsg: 'مرحبا، كنت عم احكي مع وايكو بالموقع.', thinking: 'وايكو عم يفكّر',
      busy: 'في ضغط عليي هلق. جرّب بعد دقيقة، أو احكي معنا عالواتساب.', off: 'ما قدرت جاوبك هلق. احكي معنا عالواتساب ومنرد عليك.',
      limit: 'وصلنا لحد الأسئلة اليوم. كمّل معنا عالواتساب، أو ارجعلي بكرا.',
    },
    en: {
      ask: 'Ask Wyko', hint: 'Knows our work and prices', hintPrices: 'Not sure what you need?', hintProjects: 'Want something like these?',
      role: 'YK10 AI assistant', close: 'Close chat', hide: 'Minimise assistant', open: 'Open a chat with Wyko, the AI assistant',
      hi: "Hi, I'm Wyko.", sub: "Tell me about your business and I'll point you to what fits and what it costs.",
      q: ['I need a website', 'I want a bot that replies for me', 'What are the prices?', 'Custom store or Khanak?'], direct: 'Or message us on WhatsApp',
      ph: 'Type your question...', send: 'Send', note: "AI, and it can make mistakes. Our team sees this chat, so don't share private details.", human: 'Talk to a person', fresh: 'New chat',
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
  const dock = el('div', 'yk-dock');
  const dockBuddy = buddy();
  const card = el('button', 'yk-card', { type: 'button' });
  card.setAttribute('aria-label', T.open);
  card.setAttribute('aria-expanded', 'false');
  const hint = el('span', 'yk-hint', { textContent: T.hint });
  card.append(el('b', '', { textContent: T.ask }), hint);
  const hide = el('button', 'yk-hide', { type: 'button', innerHTML: icon(X) });
  hide.setAttribute('aria-label', T.hide);
  dockBuddy.addEventListener('click', () => open());
  dock.append(dockBuddy, card, hide);

  const panel = el('div', 'yk-panel', { id: 'yk-panel' });
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', `${NAME[lang]}، ${T.role}`);
  panel.inert = true;
  card.setAttribute('aria-controls', 'yk-panel');
  const top = el('div', 'yk-top');
  const title = el('div', 'yk-title');
  title.append(el('b', '', { textContent: NAME[lang] }), el('span', '', { textContent: T.role }));
  const fresh = el('button', 'yk-fresh', { type: 'button', textContent: T.fresh, hidden: true });
  const shut = el('button', 'yk-x', { type: 'button', innerHTML: icon(X) });
  shut.setAttribute('aria-label', T.close);
  top.append(title, fresh, shut);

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
  const foot = el('div', 'yk-foot');
  const human = el('a', '', { textContent: T.human, href: waLink(T.waMsg), target: '_blank', rel: 'noopener' });
  foot.append(el('span', '', { textContent: T.note }), human);
  panel.append(top, log, form, foot);
  root.append(dock, panel);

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
    s.style.animationDelay = Math.min(state.n++ * state.step, 1800) + 'ms';
    box.append(s);
  });
  const fill = (box, text, animate) => {
    if (lang === 'ar') text = text.replace(/\$(?=\d)/g, '\u200e$'); // الدولار قبل الرقم
    const state = { n: 0, step: animate ? 32 : 0 };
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
    return Math.min(state.n * state.step, 1800);
  };
  const bubble = (m, animate) => {
    const box = el('div', 'yk-msg ' + (m.role === 'user' ? 'me' : 'bot'));
    const ms = fill(box, m.text, animate && m.role !== 'user');
    if (m.wa) box.append(el('a', 'yk-wa', { textContent: T.wa, href: waLink(m.wa), target: '_blank', rel: 'noopener' }));
    log.append(box);
    return { box, ms };
  };
  const start = () => {
    const s = el('div', 'yk-start');
    s.append(el('h2', '', { textContent: T.hi }), el('p', '', { textContent: T.sub }));
    T.q.forEach((q, i) => {
      const b = el('button', '', { type: 'button', textContent: q });
      b.style.setProperty('--i', i);
      b.addEventListener('click', () => ask(q));
      s.append(b);
    });
    s.append(el('a', 'yk-wa', { textContent: T.direct, href: waLink(T.waMsg), target: '_blank', rel: 'noopener' }));
    log.append(s);
  };
  const draw = () => {
    log.replaceChildren();
    fresh.hidden = !chat.length;
    if (chat.length) chat.forEach(m => bubble(m)); else start();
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
    busy = true;
    if (!chat.length) log.replaceChildren();
    chat.push({ role: 'user', text });
    fresh.hidden = false;
    bubble(chat.at(-1));
    input.value = ''; size();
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
        body: JSON.stringify({ lang, id: chatId, messages: chat.slice(-11).map(({ role, text }) => ({ role, text })) }),
      });
      if (r.ok) { const d = await r.json(); reply = { role: 'model', text: d.text, ...(d.wa ? { wa: d.wa } : {}) }; ok = Boolean(d.text); count(); }
      else { const e = await r.json().catch(() => ({})); reply = { role: 'model', text: e.error === 'daily' ? T.limit : r.status === 429 ? T.busy : T.off }; }
    } catch { /* النت مقطوع أو السيرفر ما رد */ }
    if (!ok) reply = { role: 'model', text: reply?.text || T.off, wa: `${T.waMsg}\n${text}` };

    wait.remove();
    const { box, ms } = bubble(reply, true);
    // الغلط ما منحفظه، لحتى ما يدخل بالسؤال الجاي
    if (ok) { chat.push(reply); talk(ms); } else { chat.pop(); mood(chatBuddy, 'sad'); }
    save();
    log.scrollTo({ top: Math.min(box.offsetTop - 70, log.scrollHeight), behavior: 'smooth' });
    busy = false; size();
  }

  // ---------- فتح وتسكير ----------
  function open() {
    if (root.classList.contains('open')) return;
    root.classList.add('open');
    panel.inert = false; dock.inert = true;
    card.setAttribute('aria-expanded', 'true');
    mood(chatBuddy, 'happy');
    setTimeout(() => { if (chatBuddy.dataset.mood === 'happy') mood(chatBuddy, 'idle'); }, 1700);
    // عالموبايل ما منفتح الكيبورد لحاله
    (matchMedia('(hover: hover)').matches ? input : shut).focus({ preventScroll: true });
  }
  function close() {
    root.classList.remove('open');
    panel.inert = true; dock.inert = false;
    card.setAttribute('aria-expanded', 'false');
    card.focus({ preventScroll: true });
  }
  const size = () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
    send.disabled = busy || !input.value.trim();
  };
  card.addEventListener('click', open);
  // أي زر عليه data-wyko بيفتح المحادثة
  document.querySelectorAll('[data-wyko]').forEach(b => { b.hidden = false; b.addEventListener('click', open); });
  shut.addEventListener('click', close);
  hide.addEventListener('click', () => {
    root.classList.add('small');
    try { sessionStorage.setItem('yk-small', '1'); } catch { /* عادي */ }
    card.focus({ preventScroll: true });
  });
  fresh.addEventListener('click', () => { if (busy) return; chat = []; newId(); save(); draw(); mood(chatBuddy, 'happy'); input.focus(); });
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });
  input.addEventListener('input', () => { size(); if (!busy) mood(chatBuddy, input.value ? 'read' : 'idle'); });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(input.value); }
  });
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) close(); });

  // العيون بتلحق الماوس
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    let queued = false;
    addEventListener('pointermove', e => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const b = root.classList.contains('open') ? chatBuddy : dockBuddy, r = b.getBoundingClientRect();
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

  // الجملة تحت الاسم بتتغير حسب القسم
  const spots = [['services', T.hintPrices], ['completed-projects', T.hintProjects]].map(([id, t]) => [document.getElementById(id), t]).filter(([n]) => n);
  if (spots.length) {
    const seen = new Map();
    const io = new IntersectionObserver(es => {
      es.forEach(e => seen.set(e.target, e.isIntersecting));
      const next = spots.find(([n]) => seen.get(n))?.[1] || T.hint;
      if (next === hint.textContent) return;
      hint.textContent = next;
      mood(dockBuddy, 'happy');
      setTimeout(() => mood(dockBuddy, 'idle'), 1500);
    }, { rootMargin: '-45% 0px -45% 0px' });
    spots.forEach(([n]) => io.observe(n));
  }

  try { if (sessionStorage.getItem('yk-small')) root.classList.add('small'); } catch { /* عادي */ }
  document.body.append(root);
  draw(); size();
  setTimeout(() => root.classList.add('in'), 900);
})();
