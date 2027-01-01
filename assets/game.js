// لعبة صفحة 404: روبوت YK10 بينط فوق الدفاتر والمكالمات الفائتة، وبيلم الطلبات
(() => {
  const box = document.querySelector('.gm'), cv = box.querySelector('canvas'), g = cv.getContext('2d');
  const over = box.querySelector('.gm-o'), msg = over.querySelector('p'), btn = over.querySelector('button');
  const out = { score: box.querySelector('[data-score]'), best: box.querySelector('[data-best]') };
  const KEY = 'yk-404-best', H = 260, FLOOR = 214, R = 44;
  let best = 0; try { best = Number(localStorage.getItem(KEY)) || 0; } catch { /* التخزين مسكّر */ }
  let W = 700, run = false, last = 0, s;

  // الركض من اليمين لليسار، متل اتجاه القراية
  const fresh = () => ({ y: 0, v: 0, jumps: 0, held: false, speed: 250, dist: 0, next: 380, score: 0, things: [], pops: [], blink: 0 });
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  let C; const colors = () => { C = { ink: css('--ink'), ln: css('--ln'), txt: css('--txt') }; };

  const fit = () => {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    const k = cv.height / H; W = cv.width / k; g.setTransform(k, 0, 0, k, 0, 0);
    draw();
  };

  const rr = (x, y, w, h, r, fill, stroke, lw = 2.5) => {
    g.beginPath(); g.roundRect(x, y, w, h, r);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
  };
  const robotX = () => W - Math.min(150, W * .24);

  const robot = () => {
    const x = robotX(), y = FLOOR - R - s.y, air = s.y > 0, step = Math.sin(s.dist / 16);
    g.save(); g.translate(x, y + R / 2); g.rotate(air ? Math.max(-.22, Math.min(.22, s.v / 2600)) : 0); g.translate(-R / 2, -R / 2);
    const leg = air ? [3, 3] : [step * 4, -step * 4];
    rr(8, R - 5 + Math.min(0, leg[0]), 9, 9, 4, '#B8932B'); rr(R - 17, R - 5 + Math.min(0, leg[1]), 9, 9, 4, '#B8932B');
    rr(0, 0, R, R - 2, 11, '#D4AF37', '#14110A');
    for (const i of [0, 1, 2]) { g.beginPath(); g.arc(9 + i * 6, 6.5, 1.7, 0, 7); g.fillStyle = '#14110A'; g.fill(); }
    rr(5, 12, R - 10, R - 20, 7, '#14110A');
    const shut = !run && s.score >= 0 && s.dead || s.blink % 3.2 < .12;
    for (const ex of [13, R - 18]) rr(ex - 2, shut ? 22 : 18, 5, shut ? 2 : 9, 2, '#F3E5AB');
    g.strokeStyle = '#F3E5AB'; g.lineWidth = 2; g.beginPath();
    if (s.dead) g.arc(R / 2 - 1, 35, 4, Math.PI * 1.15, Math.PI * 1.85); else g.arc(R / 2 - 1, 29, 4, Math.PI * .15, Math.PI * .85);
    g.stroke(); g.restore();
  };
  const DRAW = {
    book(t) { // دفتر قديم
      rr(t.x, FLOOR - t.h, t.w, t.h, 4, '#7E2620', '#3F120F'); rr(t.x + 7, FLOOR - t.h + 6, t.w - 12, t.h - 12, 2, '#F4ECD6');
      g.strokeStyle = '#B7A678'; g.lineWidth = 1.6; g.beginPath();
      for (let y = FLOOR - t.h + 13; y < FLOOR - 9; y += 6) { g.moveTo(t.x + 11, y); g.lineTo(t.x + t.w - 9, y); } g.stroke();
    },
    call(t) { // مكالمة فائتة
      const y = FLOOR - t.h; rr(t.x, y, t.w, t.h, 7, '#1B1811', C.txt, 2); rr(t.x + 4, y + 6, t.w - 8, t.h - 13, 3, '#A3281F');
      g.strokeStyle = '#fff'; g.lineWidth = 3; g.lineCap = 'round'; const cx = t.x + t.w / 2, cy = y + t.h / 2 - 1;
      g.beginPath(); g.moveTo(cx - 5, cy - 5); g.lineTo(cx + 5, cy + 5); g.moveTo(cx + 5, cy - 5); g.lineTo(cx - 5, cy + 5); g.stroke();
    },
    order(t) { // طلب جديد
      const y = t.y + Math.sin(s.dist / 40 + t.x / 90) * 3; rr(t.x, y, t.w, t.h, 6, '#FFFDF6', '#D4AF37', 3);
      g.strokeStyle = '#1E8E55'; g.lineWidth = 3.4; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(t.x + 7, y + 15); g.lineTo(t.x + 12, y + 20); g.lineTo(t.x + 20, y + 10); g.stroke();
    },
  };
  function draw() {
    if (!s) return;
    g.clearRect(0, 0, W, H);
    g.strokeStyle = C.ln; g.lineWidth = 2; g.beginPath(); g.moveTo(0, FLOOR + 1); g.lineTo(W, FLOOR + 1); g.stroke();
    g.lineWidth = 3; g.lineCap = 'round'; g.beginPath();
    for (let x = s.dist % 90 - 90; x < W; x += 90) { g.moveTo(x, FLOOR + 14); g.lineTo(x + 26, FLOOR + 14); g.moveTo(x + 52, FLOOR + 27); g.lineTo(x + 64, FLOOR + 27); } g.stroke();
    s.things.forEach(t => DRAW[t.kind](t));
    robot();
    g.textAlign = 'center'; g.font = '800 17px Alexandria, sans-serif';
    s.pops.forEach(p => { g.globalAlpha = Math.max(0, 1 - p.t / .7); g.fillStyle = C.ink; g.fillText('+1', p.x, p.y - p.t * 42); }); g.globalAlpha = 1;
  }

  const spawn = () => {
    const call = Math.random() < .45, h = call ? 42 : 30 + Math.random() * 14, w = call ? 26 : 38 + Math.random() * 12;
    s.things.push({ kind: call ? 'call' : 'book', x: -w - 10, w, h });
    const high = Math.random() < .5; // الطلب: فوق العقبة أو قبلها
    s.things.push({ kind: 'order', x: high ? -w / 2 - 24 : -w - 190, y: high ? FLOOR - 126 : FLOOR - 40, w: 27, h: 30 });
    s.next = 330 + Math.random() * 230 + s.speed * .28;
  };
  const jump = () => { if (s.jumps < 2) { s.v = s.jumps ? 520 : 640; s.jumps++; } };

  const end = () => {
    run = false; s.dead = true;
    if (s.score > best) { best = s.score; try { localStorage.setItem(KEY, best); } catch { /* عادي */ } }
    out.best.textContent = best;
    msg.textContent = s.score ? `لمّيت ${s.score === 1 ? 'طلب واحد' : s.score === 2 ? 'طلبين' : s.score < 11 ? s.score + ' طلبات' : s.score + ' طلب'} قبل ما توقع!` : 'الدفتر القديم وقّعك! جرّب مرة تانية.';
    btn.textContent = 'العب كمان مرة'; over.hidden = false;
    readyAt = performance.now() + 450;
  };
  let readyAt = 0;
  const tick = now => {
    if (!run) return draw();
    const dt = Math.min(.034, (now - last) / 1000); last = now;
    s.speed = Math.min(560, s.speed + dt * 7); const dx = s.speed * dt;
    s.dist += dx; s.blink += dt; s.next -= dx; if (s.next <= 0) spawn();
    s.v -= (s.v > 0 && !s.held ? 2500 : 1700) * dt; s.y += s.v * dt; if (s.y <= 0) { s.y = 0; s.v = 0; s.jumps = 0; }
    const rx = robotX() - R / 2 + 7, ry = FLOOR - R - s.y + 5, rw = R - 14, rh = R - 8;
    for (const t of s.things) {
      t.x += dx; const ty = t.kind === 'order' ? t.y : FLOOR - t.h;
      if (t.x < rx + rw && t.x + t.w > rx && ty < ry + rh && ty + t.h > ry) {
        if (t.kind !== 'order') { draw(); return end(), draw(); }
        t.gone = true; s.score++; out.score.textContent = s.score; s.pops.push({ x: t.x + 13, y: t.y, t: 0 });
      }
    }
    s.things = s.things.filter(t => !t.gone && t.x < W + 60);
    s.pops = s.pops.filter(p => (p.t += dt) < .7);
    draw(); requestAnimationFrame(tick);
  };
  const start = () => {
    if (run || performance.now() < readyAt) return;
    colors(); s = fresh(); run = true; over.hidden = true; out.score.textContent = 0; last = performance.now();
    cv.focus({ preventScroll: true }); requestAnimationFrame(tick);
  };

  btn.addEventListener('click', start);
  box.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    if (!run) return start();
    e.preventDefault(); s.held = true; jump();
  });
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => { s.held = false; });
  addEventListener('keydown', e => {
    if (!['Space', 'ArrowUp', 'KeyW'].includes(e.code) || e.target.closest('a, button')) return;
    e.preventDefault(); if (e.repeat) return;
    if (!run) return start();
    s.held = true; jump();
  });
  addEventListener('keyup', () => { s.held = false; });
  document.addEventListener('visibilitychange', () => { last = performance.now(); });
  new MutationObserver(() => { colors(); draw(); }).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  new ResizeObserver(fit).observe(cv);
  out.best.textContent = best; colors(); s = fresh();
  s.things = [{ kind: 'book', x: 150, w: 44, h: 38 }, { kind: 'order', x: 215, y: FLOOR - 120, w: 27, h: 30 }, { kind: 'call', x: 300, w: 26, h: 42 }]; fit();
})();
