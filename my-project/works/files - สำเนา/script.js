const cord = document.querySelector('#cord');
const rope = document.querySelector('#rope');
const hues = [45, 182, 345, 150, 220];
let step = -1;

function setHue(h){ document.documentElement.style.setProperty('--hue', h); }

const lampSvg = document.querySelector('.lamp svg');
const beams = document.querySelectorAll('.beam');
const ring = document.createElement('div');
ring.className = 'ring';
document.body.appendChild(ring);
let dragging = false, startY = 0, dy = 0, raf = null;

function pullCord(px){
  rope.setAttribute('y2', 185 + px);
  cord.setAttribute('transform', 'translate(0 ' + px + ')');
}

function replay(el, cls){
  el.classList.remove(cls);
  void el.getBoundingClientRect();
  el.classList.add(cls);
}

// release = switch the lamp: next colour, off after the last one
function toggleLamp(){
  step++;
  const on = step < hues.length;
  document.body.classList.toggle('on', on);
  if (on) setHue(hues[step]); else step = -1;
  replay(document.querySelector('#head'), 'swing');
  if (on) beams.forEach(b => replay(b, 'flick'));
}

// cord springs back with a bounce
function springBack(from){
  let y = from, v = 0;
  cancelAnimationFrame(raf);
  (function tick(){
    v += (0 - y) * 0.28;
    v *= 0.76;
    y += v;
    pullCord(y);
    if (Math.abs(y) > 0.3 || Math.abs(v) > 0.3) raf = requestAnimationFrame(tick);
    else pullCord(0);
  })();
}

cord.addEventListener('pointerdown', e => {
  dragging = true;
  startY = e.clientY;
  cancelAnimationFrame(raf);
  cord.setPointerCapture(e.pointerId);
  cord.style.cursor = 'grabbing';
  ring.style.opacity = 1;
  ring.style.left = e.clientX + 'px';
  ring.style.top = e.clientY + 'px';
});

cord.addEventListener('pointermove', e => {
  if (!dragging) return;
  const d = Math.max(0, e.clientY - startY);
  dy = 60 * (1 - Math.exp(-d / 60)); // rubber-band resistance
  pullCord(dy);
  ring.style.left = e.clientX + 'px';
  ring.style.top = e.clientY + 'px';
});

function release(){
  if (!dragging) return;
  dragging = false;
  cord.style.cursor = 'grab';
  ring.style.opacity = 0;
  const tap = dy < 6;
  if (tap) dy = 28; // a plain click still gives a short tug
  if (tap || dy > 22) toggleLamp();
  springBack(dy);
  dy = 0;
}
cord.addEventListener('pointerup', release);
cord.addEventListener('pointercancel', release);

// dust floating in the light
const dust = document.querySelector('#dust');
const dctx = dust.getContext('2d');
const DPR = Math.min(window.devicePixelRatio || 1, 2);
dust.width = 320 * DPR;
dust.height = 420 * DPR;
dctx.scale(DPR, DPR);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const motes = Array.from({ length: 70 }, () => ({
  t: Math.random(), u: Math.random(),
  r: Math.random() * 1.5 + 0.4,
  vy: Math.random() * 0.02 + 0.004,
  ph: Math.random() * 6.28, sp: Math.random() * 1.2 + 0.4
}));
let lastTs = 0;
function drawDust(ts){
  const dt = Math.min((ts - lastTs) / 1000, 0.05) || 0;
  lastTs = ts;
  dctx.clearRect(0, 0, 320, 420);
  if (document.body.classList.contains('on')){
    const hue = getComputedStyle(document.documentElement).getPropertyValue('--hue');
    for (const m of motes){
      if (!still){ m.t += m.vy * dt; if (m.t > 1) m.t = 0; }
      const wob = still ? 0 : Math.sin(ts / 1000 * m.sp + m.ph) * 0.04;
      const u = Math.min(1, Math.max(0, m.u + wob));
      const y = 80 + m.t * 312;
      const l = 98 - 68 * m.t, r = 222 + 88 * m.t;
      const x = l + (r - l) * u;
      const twinkle = 0.55 + 0.45 * Math.sin(ts / 1000 * m.sp * 2 + m.ph);
      const edge = Math.sin(Math.PI * u);
      const a = Math.sin(Math.PI * m.t) * edge * twinkle * 0.9;
      dctx.beginPath();
      dctx.fillStyle = 'hsla(' + hue + ',90%,82%,' + a.toFixed(3) + ')';
      dctx.arc(x, y, m.r, 0, 6.283);
      dctx.fill();
    }
  }
  requestAnimationFrame(drawDust);
}
requestAnimationFrame(drawDust);

// tabs
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(b => b.addEventListener('click', () => {
  const m = b.dataset.m;
  tabs.forEach(t => t.classList.toggle('act', t === b));
  document.querySelector('#signup').classList.toggle('hide', m !== 'signup');
  document.querySelector('#login').classList.toggle('hide', m !== 'login');
  document.querySelector('#title').textContent = m === 'signup' ? 'Sign Up' : 'Welcome';
  document.querySelector('#sub').textContent = m === 'signup' ? 'Create an account to get started' : 'Log in to continue to your account';
}));
