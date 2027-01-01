// الحركات (التنسيق بملف assets/motion.css). بدون أي مكتبة خارجية
// فيديوهات الإعلانات: لما يشتغل واحد بيوقف الباقي
document.addEventListener('play', e => document.querySelectorAll('.vd video').forEach(v => { if (v !== e.target) v.pause(); }), true);
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => [...document.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  // الضو بيلحق الماوس: بالبداية وحول البطاقات
  const follow = el => el.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`);
  }, { passive: true });
  const stage = document.querySelector('.st-stage');
  if (stage) { stage.insertAdjacentHTML('afterbegin', '<div class="st-dots" aria-hidden="true"></div>'); follow(stage); }
  $('.bx-v, .pr-t, #reviews article').forEach(el => { el.classList.add('glow'); follow(el); });
  if (calm) return;

  // العناوين: كل كلمة لحالها (مو كل حرف، لأن العربي حروفه موصولة)
  const split = el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 1) return walk(n);
      if (n.nodeType !== 3 || !n.data.trim()) return;
      n.replaceWith(...n.data.split(/(\s+)/).filter(Boolean).map(w => {
        if (!w.trim()) return w;
        const s = document.createElement('span');
        s.className = 'wd'; s.style.setProperty('--i', i++); s.textContent = w;
        return s;
      }));
    });
    walk(el);
  };
  $('.st-h').forEach(split);
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    if (e.target.dataset.to) count(e.target); else e.target.classList.add('in');
  }), { threshold: .4 });
  $('main section:not(#hero) h2').forEach(h => { split(h); h.classList.add('split'); seen.observe(h); });

  // الأرقام بتعد لما تبيّن
  const count = el => {
    const end = Number(el.dataset.to), pre = el.dataset.pre, t0 = performance.now();
    const step = t => {
      const p = Math.min(1, (t - t0) / 1100);
      el.textContent = pre + Math.round(end * (1 - (1 - p) ** 4));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  $('.pr-n, .intro dd').forEach(el => {
    const m = el.textContent.trim().match(/^(\$?)(\d+)$/);
    if (m) { el.dataset.pre = m[1]; el.dataset.to = m[2]; el.style.minWidth = `${el.offsetWidth}px`; seen.observe(el); }
  });

  $('#story-wa, #contact button[type="submit"], .pr-t.full .pr-b').forEach(b => b.classList.add('shine'));
})();
