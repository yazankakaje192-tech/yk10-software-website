// صفحة الدومين: البحث وطلب الحجز. السيرفر: netlify/functions/lead.mjs
(() => {
  const $ = s => document.querySelector(s), form = $('.bk'), box = $('.ds'), q = $('#ds-q'), res = $('.ds-r');
  const PHONE = '963992481591', wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const isSy = n => n.endsWith('.sy'), isCom = n => n.endsWith('.com');

  // ---------- البحث ----------
  const NOTE = { taken: 'محجوز', special: 'ممنوع لحاله، ضيفله كلمة', unknown: 'ما قدرنا نفحصه هلق', bad: 'اسم غير صحيح' };
  const ERR = { arabic: 'اكتب الاسم بالأحرف الإنكليزية، أو خلي وايكو يقترحلك.', name: 'الاسم لازم يكون أحرف إنكليزية وأرقام وشرطة بس، من حرفين وطالع، وبدون فراغات.', busy: 'فحصت كتير أسماء ورا بعض. استنى دقيقة وجرّب.', off: 'ما قدرنا نفحص هلق. جرّب بعد شوي، أو ابعتلنا الاسم عالواتساب.' };
  const pick = name => {
    $('#bk-domain').value = name;
    $('#book').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    $('#bk-first').focus({ preventScroll: true });
  };
  const row = (r, i) => {
    const li = el('li', r.state), b = el('b', '', r.name);
    li.style.setProperty('--i', i);
    li.append(b, el('span', '', r.state === 'free' ? (isSy(r.name) ? 'متاح · 1,500 ل.س بالسنة' : isCom(r.name) ? 'متاح · 2,500 ل.س أول سنة' : 'متاح') : NOTE[r.state]));
    if (r.state === 'free' && (isSy(r.name) || isCom(r.name))) li.querySelector('span').append(el('small', '', isSy(r.name) ? 'الفريق بيراجعه بالأول' : 'والتجديد 3,000 بالسنة'));
    if (r.state !== 'free') return li;
    const go = el(isSy(r.name) ? 'button' : 'a', 'go', isSy(r.name) || isCom(r.name) ? 'احجزه' : 'شو سعره؟');
    if (isSy(r.name)) { go.type = 'button'; go.addEventListener('click', () => pick(r.name)); }
    else { go.href = wa(`مرحبا YK10 👋 بدي أحجز دومين ${r.name}.${isCom(r.name) ? '\nكيف بدفع بشام كاش؟' : '\nقديش سعر أول سنة، وقديش التجديد؟'}`); go.target = '_blank'; go.rel = 'noopener'; }
    li.append(go);
    return li;
  };
  let run = 0;
  const search = async (name, fill) => {
    const id = ++run;
    res.replaceChildren(el('div', 'wait'), el('div', 'wait'), el('div', 'wait'));
    let d, status = 0;
    try { const r = await fetch('/api/domain', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ q: name }) }); status = r.status; d = await r.json(); } catch { /* النت مقطوع */ }
    if (id !== run) return;
    if (!d?.results) return res.replaceChildren(el('p', '', ERR[status === 429 ? 'busy' : d?.error] || ERR.off));
    const ul = el('ul'); d.results.forEach((r, i) => ul.append(row(r, i)));
    res.replaceChildren(ul);
    if (fill && d.results[0]?.state === 'free' && isSy(d.results[0].name)) $('#bk-domain').value = d.results[0].name;
    if (d.results.some(r => r.state === 'free' && isSy(r.name))) res.append(el('p', '', 'الدومين السوري: فريقنا بيراجع الاسم وبيتأكد منه بالأول، وبعدها بتدفع.'));
  };
  box.addEventListener('submit', e => { e.preventDefault(); if (q.value.trim()) search(q.value.trim()); else q.focus(); });

  // ---------- فرد أو جهة ----------
  const kind = () => form.elements.kind.value;
  const sync = () => {
    form.querySelectorAll('[data-for]').forEach(n => { const on = n.dataset.for === kind(); n.hidden = !on; if (n.matches('fieldset')) n.disabled = !on; n.querySelectorAll('input').forEach(i => { i.disabled = !on; }); });
    const s = form.querySelector('[data-person]'); s.textContent = s.dataset[kind()];
  };
  form.querySelectorAll('[name=kind]').forEach(r => r.addEventListener('change', sync));
  sync();

  // ---------- الأوراق: منصغّر الصور بالمتصفح قبل ما تنبعت ----------
  const ready = new Map();
  const shrink = async f => {
    if (f.type === 'application/pdf') return f;
    const img = await createImageBitmap(f), k = Math.min(1, 1800 / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return new Promise((ok, no) => c.toBlob(b => (b ? ok(b) : no()), 'image/jpeg', .85));
  };
  form.querySelectorAll('.bk-up input').forEach(i => i.addEventListener('change', async () => {
    const up = i.closest('.bk-up'), hint = up.querySelector('small');
    ready.delete(i.name); up.classList.remove('ok', 'no');
    const f = i.files[0];
    if (!f) { hint.textContent = hint.dataset.hint; return; }
    hint.textContent = 'عم نجهّزها...';
    try {
      const b = await shrink(f);
      if (i.files[0] !== f) return;
      if (b.size > 2.1e6) throw 0;
      ready.set(i.name, b); up.classList.add('ok'); hint.textContent = '✓ ' + f.name;
    } catch { i.value = ''; up.classList.add('no'); hint.textContent = 'ما زبطت. جرّب صورة JPG، أو PDF أصغر من 2 ميغا.'; }
  }));

  // ---------- الإرسال ----------
  const err = form.querySelector('.bk-e'), btn = form.querySelector('[type=submit]');
  const fail = t => { err.textContent = t; err.hidden = false; };
  const good = i => (i.type === 'file' ? ready.has(i.name) : i.type === 'checkbox' ? i.checked : i.name === 'domain' ? /^[a-z0-9][a-z0-9-]*[a-z0-9](\.[a-z]+)?\.sy$/i.test(i.value.trim()) : i.name === 'phone' ? i.value.replace(/\D/g, '').length >= 9 : i.value.trim() && i.checkValidity());
  form.addEventListener('input', e => e.target.closest('.no')?.classList.remove('no'));
  form.addEventListener('submit', async e => {
    e.preventDefault(); err.hidden = true;
    const bad = [...form.querySelectorAll('[required]')].filter(i => !i.disabled && !good(i));
    form.querySelectorAll('.no').forEach(n => n.classList.remove('no'));
    bad.forEach(i => i.closest('label').classList.add('no'));
    if (bad.length) { fail(bad[0].name === 'domain' ? 'اكتب الدومين السوري كامل، متل maamoulna.sy.' : 'في خانات ناقصة أو مو صحيحة، علّمناها بالأحمر.'); return bad[0].focus(); }
    const d = new FormData(form);
    ready.forEach((b, k) => { if (d.has(k)) d.set(k, b, k); });
    btn.disabled = true; btn.textContent = 'عم نبعت الطلب...';
    let r, status = 0;
    try { const x = await fetch('/api/book', { method: 'POST', body: d }); status = x.status; r = await x.json(); } catch { /* النت مقطوع */ }
    btn.disabled = false; btn.textContent = 'ابعت طلب الحجز';
    if (!r?.ref) return fail(status === 409 ? (r.error === 'special' ? 'هالاسم ممنوع لحاله، ضيفله كلمة أو رقم.' : 'هالاسم صار محجوز. اختار غيره من البحث فوق.') : status === 413 || r?.error === 'files' ? 'في مشكلة بالصور. جرّب ترفعهن من جديد.' : status === 429 ? 'بعتت كتير طلبات. استنى دقيقة وجرّب.' : 'ما انبعت الطلب. جرّب مرة تانية، أو احكينا عالواتساب.');
    const ok = $('.bk-ok'), a = el('a', 'btn', 'خبّرنا عالواتساب');
    a.href = wa(`مرحبا YK10 👋 بعتت طلب حجز دومين ${r.domain} من الموقع.\nرقم الطلب: ${r.ref}\nبس تراجعوه، ابعتولي تفاصيل الدفع بشام كاش.`); a.target = '_blank'; a.rel = 'noopener';
    ok.replaceChildren(el('h3', '', 'وصلنا طلبك'), el('p', '', `الدومين ${r.domain}، ورقم الطلب ${r.ref}. الفريق بيراجع الاسم والأوراق بالأول، وبعدها منبعتلك تفاصيل الدفع بشام كاش والاستمارة لتوقّعها.`), a);
    form.reset(); ready.clear(); form.hidden = true; ok.hidden = false; ok.scrollIntoView({ block: 'center' }); a.focus({ preventScroll: true });
  });

  // جاي من وايكو أو من رابط فيه اسم: ?d=maamoulna.sy
  const d = new URLSearchParams(location.search).get('d');
  if (d && /^[a-z0-9.-]{2,80}$/i.test(d)) { q.value = d; search(d, true); }
})();
