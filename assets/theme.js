// الوضع الفاتح والداكن: أول مرة حسب جهاز الزائر، وبعدها حسب اختياره (محفوظ بمتصفحه)
(() => {
  const root = document.documentElement, system = matchMedia('(prefers-color-scheme: light)');
  const saved = () => { try { return localStorage.getItem('yk-theme'); } catch { return null; } };
  const set = theme => {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#FBF7EC' : '#0A0907');
    document.querySelectorAll('[data-theme-toggle]').forEach(b => b.setAttribute('aria-pressed', theme === 'light'));
  };
  const start = () => set(saved() || (system.matches ? 'light' : 'dark'));
  start();
  document.addEventListener('DOMContentLoaded', start);

  // شاشة التحميل: أول فتحة بالجلسة بس. إذا الصفحة والخط جهزوا أبكر من 0.8 ثانية، بتطلع أسرع
  let seen = true;
  try { seen = sessionStorage.getItem('yk-seen'); sessionStorage.setItem('yk-seen', '1'); } catch { /* التخزين مسكّر */ }
  if (!seen) {
    root.classList.add('ld-on');
    document.addEventListener('DOMContentLoaded', () => {
      const ld = document.querySelector('.ld');
      if (!ld) return;
      ld.addEventListener('animationend', e => { if (e.target === ld) { ld.remove(); root.classList.remove('ld-on', 'ld-go'); } });
      document.fonts.ready.then(() => {
        const shown = ld.getAnimations()[0]?.currentTime ?? 0;
        setTimeout(() => { if ((ld.getAnimations()[0]?.currentTime ?? 999) < 780) root.classList.add('ld-go'); }, Math.max(0, 450 - shown));
      });
    });
  }
  system.addEventListener('change', start);
  addEventListener('storage', e => { if (e.key === 'yk-theme') start(); });
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-theme-toggle]')) return;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('yk-theme', next); } catch { /* التخزين مسكّر */ }
    // اللون الجديد بينفرش دائرة من الزر (وإذا المتصفح قديم بيتبدّل عادي)
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return set(next);
    const b = e.target.closest('[data-theme-toggle]').getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => set(next)).ready.then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' },
    )).catch(() => {});
  });
})();
