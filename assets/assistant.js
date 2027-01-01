// «وايكو»: مساعد الموقع. الشكل والحركة هون، والردود من netlify/functions/chat.mjs
(() => {
  const NAME = { ar: 'وايكو', en: 'Wyko' };
  const PHONE = '963992481591';
  const lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
  const T = {
    ar: {
      card: [['اسأل وايكو', 'بيعرف شغلنا وأسعارنا'], ['مرحبا! أنا وايكو 👋', 'اسألني أي شي']],
      tips: { prices: 'محتار بالباقة؟ خليني أرشّحلك الأنسب لميزانيتك!', khanak: 'جرّب خانك 7 أيام مجاناً.. ولا بدك متجر خاص؟', bots: 'الواتس عندك فوضى؟ شوف كيف البوت بيلمّ الطلبات لحاله!' },
      book: 'احجز', tone: ['مختصر', 'بالتفصيل'], toneL: ['طريقة الرد: مختصر وسريع. اكبس لتصير شرح بالتفصيل', 'طريقة الرد: شرح بالتفصيل. اكبس لتصير مختصر وسريع'],
      quiz: 'احزر شو بيناسب محلي؟ 🎯',
      quiz1: ['يلا نحزر، سؤالين بس. شو نوع شغلك؟', ['محل ألبسة', 'مطعم أو كافيه', 'عيادة أو صالون', 'خدمات أو شغل حر']],
      quiz2: ['تمام. وكم طلب بيجيك باليوم تقريباً؟', ['لسا عم ببلّش', 'أقل من 10', 'من 10 لـ 50', 'أكتر من 50']],
      role: 'مساعد YK10 الذكي', close: 'سكّر المحادثة', hide: 'صغّر المساعد', open: 'افتح المحادثة مع وايكو، المساعد الذكي',
      hi: 'أهلين، أنا وايكو.', sub: 'شركة أو عيادة أو مكتب؟ ولا محل أو مطعم؟ احكيلي، وبدلّك شو بيناسبك وقديش بيكلّف.',
      q: ['بدي نظام أو موقع لشركتي', 'عندي محل وبدي متجر إلكتروني', 'شو طرق الدفع عندكم؟', 'بدي مساعد ذكي متلك على واتساب'], direct: 'أو احكي معنا عالواتساب',
      ph: 'اكتب سؤالك...', send: 'ابعت', note: 'ذكاء اصطناعي وممكن يغلط. المحادثة بتوصل لفريقنا، فلا تكتب معلومات خاصة.', human: 'احكي مع إنسان', fresh: 'محادثة جديدة',
      wa: 'كمّل عالواتساب', waMsg: 'مرحبا، كنت عم احكي مع وايكو بالموقع.', thinking: 'وايكو عم يفكّر',
      busy: 'في ضغط عليي هلق. جرّب بعد دقيقة، أو احكي معنا عالواتساب.', off: 'ما قدرت جاوبك هلق. احكي معنا عالواتساب ومنرد عليك.',
      limit: 'وصلنا لحد الأسئلة اليوم. كمّل معنا عالواتساب، أو ارجعلي بكرا.',
    },
    en: {
      card: [['Ask Wyko', 'Knows our work and prices'], ["Hi! I'm Wyko 👋", 'Ask me anything']],
      tips: { prices: "Not sure which package? I'll find the one that fits your budget!", khanak: 'Try Khanak free for 7 days, or want a store of your own?', bots: 'WhatsApp a mess? See how a bot collects the orders for you!' },
      book: 'Book', tone: ['Short', 'Detailed'], toneL: ['Reply style: short and quick. Press for detailed answers', 'Reply style: detailed. Press for short answers'],
      quiz: 'Guess what suits my shop 🎯',
      quiz1: ["Let's guess, just two questions. What kind of work do you do?", ['Clothes shop', 'Restaurant or café', 'Clinic or salon', 'Services or freelance']],
      quiz2: ['Got it. Roughly how many orders do you get a day?', ['Just starting', 'Fewer than 10', '10 to 50', 'More than 50']],
      role: 'YK10 AI assistant', close: 'Close chat', hide: 'Minimise assistant', open: 'Open a chat with Wyko, the AI assistant',
      hi: "Hi, I'm Wyko.", sub: "A company, clinic, or office? Or a shop or restaurant? Tell me, and I'll point you to what fits and what it costs.",
      q: ['I need a system or site for my company', 'I have a shop and want an online store', 'How can I pay?', 'I want an assistant like you on WhatsApp'], direct: 'Or message us on WhatsApp',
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
  const txt = el('span', 'yk-txt'), head = el('b'), hint = el('span', 'yk-hint');
  const say = ([a, b]) => { head.textContent = a; hint.textContent = b; head.hidden = !a; dock.classList.toggle('tip', !a); };
  txt.append(head, hint); card.append(txt, el('i', 'yk-dot'));
  say(T.card[0]);
  const hide = el('button', 'yk-hide', { type: 'button', innerHTML: icon(X) });
  hide.setAttribute('aria-label', T.hide);
  dockBuddy.addEventListener('click', () => open());
  const mark = el('span', 'yk-q', { textContent: lang === 'ar' ? '؟' : '?' });
  mark.setAttribute('aria-hidden', 'true');
  dock.append(dockBuddy, mark, card, hide);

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
  const foot = el('div', 'yk-foot');
  const human = el('a', '', { textContent: T.human, href: waLink(T.waMsg), target: '_blank', rel: 'noopener' });
  foot.append(el('span', '', { textContent: T.note }), human);
  // الملاحظة جنب راس الروبوت، فالرسائل بتخلص فوقه وما بيتغطى منها شي
  panel.append(top, log, foot, form);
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
    [T.quiz, ...T.q].forEach((q, i) => {
      const b = el('button', i ? '' : 'yk-quiz', { type: 'button', textContent: q });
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
    const next = text === T.quiz ? [T.quiz1, 1] : step === 1 ? [T.quiz2, 2] : null;
    if (next) {
      chat.push({ role: 'model', text: next[0][0], opts: next[0][1], quiz: next[1] });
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
        body: JSON.stringify({ lang, id: chatId, tone: full ? 'full' : 'short', quiz: step === 2, messages: chat.slice(-11).map(({ role, text }) => ({ role, text })) }),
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
    root.classList.add('open', 'met');
    try { sessionStorage.setItem('yk-met', '1'); } catch { /* عادي */ }
    document.querySelector('.yk-arrow')?.remove();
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
    small = true; mini();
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

  // عالموبايل، أو إذا الزبون صغّره: دائرة صغيرة ونقطة، بدون فقاعات
  let small = false; try { small = Boolean(sessionStorage.getItem('yk-small')); if (sessionStorage.getItem('yk-met')) root.classList.add('met'); } catch { /* عادي */ }
  const phone = matchMedia('(max-width: 600px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const busyPage = Boolean(document.querySelector('.ds')); // صفحة الدومين: دائرة صغيرة، لحتى ما يغطي نتيجة البحث
  const mini = () => root.classList.toggle('mini', small || phone.matches || busyPage);
  phone.addEventListener('change', mini); mini();

  // ---------- نص البطاقة: بيتبدّل بالبداية، وبيعطي تلميح مرة وحدة لكل قسم ----------
  const quiet = () => root.classList.contains('open') || root.classList.contains('mini') || document.hidden;
  const swap = async lines => {
    if (calm.matches || quiet()) return say(lines);
    await txt.animate([{}, { opacity: 0, transform: 'translateY(-9px)' }], { duration: 220, easing: 'ease-in', fill: 'forwards' }).finished;
    say(lines);
    txt.getAnimations().forEach(a => a.cancel());
    txt.animate([{ opacity: 0, transform: 'translateY(9px)' }, {}], { duration: 320, easing: 'cubic-bezier(.2, .8, .2, 1)' });
  };
  const hero = document.querySelector('#hero, .hero');
  let turn = 0, tipTimer = 0, atHero = Boolean(hero);
  if (hero) new IntersectionObserver(([e]) => { atHero = e.isIntersecting; }).observe(hero);
  setInterval(() => {
    if (calm.matches || tipTimer || quiet() || dock.matches(':hover, :focus-within')) return;
    const n = atHero ? 1 - turn : 0;
    if (n !== turn) swap(T.card[turn = n]);
  }, 7000);

  let told = []; try { told = JSON.parse(sessionStorage.getItem('yk-tips')) || []; } catch { /* التخزين مسكّر */ }
  const spots = new Map([['prices', '.pr-tiers'], ['bots', '.bx-g.two'], ['khanak', '.kh']].map(([k, q]) => [document.querySelector(q), k]).filter(([n]) => n));
  const io = new IntersectionObserver(es => es.forEach(e => {
    const k = spots.get(e.target);
    if (!e.isIntersecting || told.includes(k) || quiet()) return;
    told.push(k); try { sessionStorage.setItem('yk-tips', JSON.stringify(told)); } catch { /* عادي */ }
    swap(['', T.tips[k]]); mood(dockBuddy, 'happy');
    setTimeout(() => mood(dockBuddy, 'idle'), 1500);
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => { tipTimer = 0; swap(T.card[turn = 0]); }, 9000);
  }), { rootMargin: '-40% 0px -40% 0px' });
  spots.forEach((k, n) => io.observe(n));

  // سهم بيدل عليه: أول زيارة بس، بعد 4 ثواني، بينبض مرتين وبيختفي
  setTimeout(() => {
    try { if (calm.matches || quiet() || localStorage.getItem('yk-arrow')) return; localStorage.setItem('yk-arrow', '1'); } catch { return; }
    const a = el('span', 'yk-arrow', { innerHTML: icon('M4 12h15M13 6l6 6-6 6') });
    a.setAttribute('aria-hidden', 'true');
    a.addEventListener('animationend', () => a.remove());
    dock.append(a);
  }, 4000);

  document.body.append(root);
  draw(); size();
  setTimeout(() => root.classList.add('in'), 900);
})();
