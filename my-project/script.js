/* =====================================================================
   0. Personal Profile Data (แก้ข้อมูลโปรไฟล์ตรงนี้ได้เลย)
      - ถ้ามีรูปโปรไฟล์ ให้นำไฟล์ไปวางใน my-project/assets/profile.jpg
        แล้วใส่ path ในช่อง avatar เช่น "./assets/profile.jpg"
   ===================================================================== */
const profile = {
  stageName: "ชื่อวงการ",
  avatar: "", // ตัวอย่าง: "./assets/profile.jpg"
  banner: "./assets/pppoooppp.jpg", // ตัวอย่าง: "./assets/profile-banner.png" (รูปแบนเนอร์ที่ทำจาก Canva)
  role: "Web & Creative Builder",
  origin: "ชลบุรี, ประเทศไทย",
  status: "เปิดรับงาน / สะสมผลงาน",
  bio: "สวัสดีครับ ยินดีต้อนรับเข้าสู่คลังผลงานส่วนตัว พื้นที่นี้สร้างขึ้นเพื่อรวบรวมโปรเจกต์และให้ลูกค้าเข้ามาดูเครดิตได้อย่างสะดวก"
};

/* =====================================================================
   1. Personal Archive Works Data (แก้ข้อมูลผลงานตรงนี้ที่เดียว)
   ===================================================================== */
const works = [
  {
    folder: "files - สำเนา",
    name: "files - สำเนา",
    type: "เว็บ / โค้ด",
    year: "2026",
    status: "review",
    c: "#a7a38f",
    t: "#2f3022",
    desc: "ใส่คำอธิบายหรือข้อความย่อของคุณตรงนี้ได้เลย",
    img: "",
    link: "./works/files - สำเนา/index.html"
  }
];

/* =====================================================================
   2. Subtle Offline Web Audio SFX (Folder pull / open / close)
   ===================================================================== */
let soundEnabled = true;
let audioCtx = null;

function playSfx(kind) {
  if (!soundEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = kind === "open" ? "triangle" : "sine";

    if (kind === "open") {
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(510, now + 0.12);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    } else {
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.09);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    }
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  } catch (e) {}
}

/* =====================================================================
   3. Profile Chip & Modal Setup
   ===================================================================== */
const $ = (s) => document.querySelector(s);
const profileBtn = $("#profileBtn");
const profileDlg = $("#profileDlg");
const creatorTabBtn = $("#creatorTabBtn");
const hdrAvatar = $("#hdrAvatar");
const hdrBanner = $("#hdrBanner");
const hdrStageName = $("#hdrStageName");

const avatarInner = profile.avatar
  ? `<img src="${profile.avatar}" alt="${profile.stageName}" onerror="this.remove()">`
  : (profile.stageName.trim().charAt(0).toUpperCase() || "P");

[[hdrAvatar, profile.avatar, "#hdrAvatarHint"], [hdrBanner, profile.banner, "#hdrBannerHint"]].forEach(([el, url, hint]) => {
  if (!url) return;
  el.addEventListener("load", () => document.querySelector(hint).remove(), { once: true });
  el.setAttribute("href", url);
});
hdrStageName.textContent = profile.stageName;

function openProfile(fromTab = false) {
  playSfx("open");
  profileDlg.classList.toggle("from-tab", fromTab);
  profileDlg.innerHTML = `
    <div class="pf-card">
      <div class="pf-top">
        <div class="pf-avatar-lg">${avatarInner}</div>
        <div class="pf-name-wrap">
          <h2>${profile.stageName}</h2>
          <span class="pf-role">${profile.role}</span>
        </div>
      </div>

      <div class="pf-info-list">
        <div class="pf-info-row">
          <span>มาจาก / ที่อยู่</span>
          <strong>${profile.origin}</strong>
        </div>
        <div class="pf-info-row">
          <span>สถานะปัจจุบัน</span>
          <strong>${profile.status}</strong>
        </div>
      </div>

      <div class="pf-bio">${profile.bio}</div>

      <button type="button" class="pf-close" id="pfCloseBtn">เก็บเอกสารโปรไฟล์</button>
    </div>
  `;
  profileDlg.showModal();
  profileDlg.querySelector("#pfCloseBtn").onclick = () => {
    playSfx("close");
    profileDlg.close();
  };
}

profileBtn.onclick = () => openProfile(false);
if (creatorTabBtn) {
  creatorTabBtn.onclick = () => openProfile(true);
}

profileDlg.addEventListener("click", (e) => {
  if (e.target === profileDlg) {
    playSfx("close");
    profileDlg.close();
  }
});

// แสดงแท็บเอกสารด้านขวาเมื่อเลื่อนลงมาพ้นแถบโปรไฟล์ด้านบน
function toggleCreatorTab() {
  if (!creatorTabBtn) return;
  const scrolledPastHeader = window.scrollY > 180;
  creatorTabBtn.classList.toggle("show", scrolledPastHeader);
}
window.addEventListener("scroll", toggleCreatorTab, { passive: true });
toggleCreatorTab();

/* =====================================================================
   4. Folder Pull-Out & Open Choreography
   ===================================================================== */
const stage = $(".stage"), titles = $(".titles"), shelf = $(".shelf"), dlg = $("#workDlg"), feat = $("#feat");
const toast = $("#toast");
const artHtml = (w) => {
  const fallback = `background-image:linear-gradient(160deg,#0000 55%,#0005 55%),radial-gradient(circle at 70% 30%,#fff7 0 12%,#0000 12.5%)`;
  if (w.svg) return `<div class="art" style="position:relative;min-height:0;overflow:hidden;border-radius:4px;box-shadow:inset 0 0 0 1px rgba(0,0,0,0.08);">${w.svg}</div>`;
  if (w.img) {
    return `<div class="art" style="position:relative;min-height:0;overflow:hidden;border-radius:4px;box-shadow:inset 0 0 0 1px rgba(0,0,0,0.08);${fallback}"><img src="${w.img}" alt="${w.name}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;display:block;" onerror="this.style.display='none'"></div>`;
  }
  return `<div class="art" style="position:relative;min-height:0;overflow:hidden;border-radius:4px;box-shadow:inset 0 0 0 1px rgba(0,0,0,0.08);${fallback}"></div>`;
};
const styleVar = (w) => `--c:${w.c};--t:${w.t}`;
let src, busy, toastTimer;
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function copyRef(w) {
  const text = `works/${w.folder}/index.html — ${w.name}`;
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(`คัดลอกแล้ว: works/${w.folder}/`);
  } catch (e) {}
  document.body.removeChild(ta);
}

function path() {
  const a = src.getBoundingClientRect(), b = dlg.getBoundingClientRect();
  const x = a.left + a.width / 2 - (b.left + b.width / 2);
  const y = a.top + a.height / 2 - (b.top + b.height / 2);
  const k = a.height / b.height;
  return [
    { transform: `translate(${x}px,${y}px) scale(${k}) rotateY(78deg)`, offset: 0 },
    { transform: `translate(${x}px,${y - 110}px) scale(${k}) rotateY(70deg) rotateZ(-5deg)`, offset: 0.35 },
    { transform: `translate(${x * 0.3}px,${y * 0.2 - 50}px) scale(1.08) rotateY(-18deg) rotateZ(4deg)`, offset: 0.75 },
    { transform: "none", offset: 1 }
  ];
}

const opened = [
  { transform: "rotateY(0)", opacity: 1 },
  { opacity: 1, offset: 0.7 },
  { transform: "rotateY(-155deg)", opacity: 0 }
];

async function show(w, el) {
  if (busy) return;
  busy = true;
  src = el;
  playSfx("open");

  const statusBadge = w.status === "review"
    ? `<div style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border:1.5px solid #dc2626;color:#dc2626;background:rgba(220,38,38,0.08);font-size:11.5px;font-weight:700;border-radius:999px;width:fit-content;">● อยู่ในระหว่างตรวจสอบ</div>`
    : `<div style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border:1.5px solid #16a34a;color:#15803d;background:rgba(22,163,74,0.12);font-size:11.5px;font-weight:700;border-radius:999px;width:fit-content;">✓ สำเร็จแล้ว</div>`;

  const openBtn = w.link
    ? `<a href="${w.link}" target="_blank" rel="noopener" style="flex:1;text-align:center;text-decoration:none;border:1px solid currentColor;border-radius:6px;padding:9px 10px;font-size:13px;font-weight:700;color:var(--bg);background:var(--ink);">เปิดดูเนื้อหาข้างใน ↗</a>`
    : "";

  dlg.innerHTML = `
    <div class="fly" style="${styleVar(w)}">
      <div class="page" style="position:relative;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px dashed var(--hairline);padding-bottom:8px;">
          <span class="page-meta">REF • works/${w.folder}/</span>
          ${statusBadge}
        </div>
        <h2 style="font-size:26px;line-height:1.2;margin-top:2px;">${w.name}</h2>
        <div style="display:flex;gap:6px;flex-wrap:wrap;font-size:11.5px;font-family:var(--font-mono);opacity:0.85;">
          <span style="padding:2px 8px;border:1px solid var(--hairline);border-radius:4px;">หมวด: ${w.type}</span>
          <span style="padding:2px 8px;border:1px solid var(--hairline);border-radius:4px;">ปี ${w.year}</span>
        </div>
        ${artHtml(w)}
        <div style="padding:10px 12px;border:1px solid var(--hairline);border-radius:6px;background:rgba(0,0,0,0.03);font-size:13.5px;line-height:1.55;">
          ${w.desc}
        </div>
        <div class="page-actions" style="padding-top:6px;">
          ${openBtn}
          <button type="button" id="copyBtn" style="border-radius:6px;">คัดลอกอ้างอิง</button>
          <button type="button" id="closeBtn" style="border-radius:6px;">เก็บแฟ้ม</button>
        </div>
      </div>
      <div class="cover paper" style="justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:11px;opacity:0.75;border-bottom:1px solid currentColor;padding-bottom:6px;">
          <span>ARCHIVE FILE</span>
          <span>${w.year}</span>
        </div>
        <h2 style="margin-top:8px;">${w.name}</h2>
        ${artHtml(w)}
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;border-top:1px solid currentColor;padding-top:6px;">
          <span>${w.type}</span>
          <span style="font-family:var(--font-mono);opacity:0.8;">OPEN →</span>
        </div>
      </div>
    </div>`;

  const fly = dlg.querySelector(".fly");
  const cover = dlg.querySelector(".cover");
  if (!fly || !cover) {
    busy = false;
    return;
  }

  dlg.showModal();
  src.style.visibility = "hidden";
  dlg.querySelector("#closeBtn").onclick = close;
  dlg.querySelector("#copyBtn").onclick = () => copyRef(w);

  await fly.animate(path(), { duration: calm() ? 1 : 920, easing: "cubic-bezier(.45,.05,.2,1)" }).finished;
  await cover.animate(opened, { duration: calm() ? 1 : 620, easing: "ease-in-out", fill: "forwards" }).finished;
  busy = false;
}

async function close() {
  if (busy) return;
  busy = true;
  playSfx("close");
  const fly = dlg.querySelector(".fly");
  const cover = dlg.querySelector(".cover");
  if (cover) {
    await cover.animate(opened, { duration: calm() ? 1 : 440, direction: "reverse", fill: "forwards" }).finished;
  }
  if (fly) {
    await fly.animate(path(), { duration: calm() ? 1 : 720, direction: "reverse", easing: "ease-in-out", fill: "forwards" }).finished;
  }
  dlg.close();
  if (src) src.style.visibility = "";
  src = null;
  busy = false;
  draw();
}

dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });

/* =====================================================================
   5. Build Stage & Shelf
   ===================================================================== */
const backs = [], files = [], names = [];

works.forEach((w, i) => {
  const b = document.createElement("div");
  b.className = "back paper";
  b.style.cssText = styleVar(w) + ";filter:saturate(.8) brightness(.92)";

  const f = document.createElement("button");
  f.className = "file paper";
  f.style.cssText = styleVar(w);
  f.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;width:100%;font-family:var(--font-mono);font-size:11px;opacity:0.75;border-bottom:1px solid currentColor;padding-bottom:6px;">
      <span>NO. ${String(i + 1).padStart(2, "0")}</span>
      <span>${w.year}</span>
    </div>
    <h2 style="margin-top:8px;">${w.name}</h2>
    ${artHtml(w)}
    <div style="display:flex;justify-content:space-between;align-items:center;width:100%;font-size:12px;font-weight:700;border-top:1px solid currentColor;padding-top:6px;">
      <span>${w.type}</span>
      <span style="font-family:var(--font-mono);font-size:11px;">${w.status === "review" ? "● ตรวจสอบ" : "✓ พร้อมดู"}</span>
    </div>
    <span class="tab paper">แฟ้ม ${i + 1}</span>
  `;
  f.onclick = () => show(w, f);

  const n = document.createElement("span");
  n.textContent = w.name;
  stage.append(b, f);
  titles.append(n);
  backs.push(b); files.push(f); names.push(n);

  const s = document.createElement("div");
  s.className = "spine";
  s.tabIndex = 0;
  s.setAttribute("role", "button");
  s.setAttribute("aria-label", w.name);
  s.style.cssText = styleVar(w) + `;--y:${30 + (i % 4) * 55}px;transition-delay:${i * 70}ms`;
  s.innerHTML = `<div class="face paper"><span class="v d">${w.name}</span></div><span class="tab paper">${w.type}</span>`;
  s.onclick = () => show(w, s);
  s.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(w, s); } };
  shelf.append(s);
});

feat.style.height = Math.max(works.length, 1) * 100 + "vh";

function draw() {
  if (works.length === 0) return;
  const h = stage.offsetHeight, p = Math.min(works.length - 1, Math.max(0, scrollY / h));
  works.forEach((_, i) => {
    const d = i - p, vis = Math.abs(d) < 1;
    files[i].style.visibility = backs[i].style.visibility = vis ? "visible" : "hidden";
    backs[i].style.transform = `translateY(${d * (h - 112)}px)`;
    backs[i].style.clipPath = `inset(${Math.max(0, -d * (h - 112))}px 0 0 0 round 8px)`;
    files[i].style.transform = `translateY(${d * h * 0.95}px) rotateZ(${-9 - d * 28}deg) rotateY(${-22 + d * 85}deg) rotateX(${8 + d * 30}deg)`;
  });
  const cur = Math.round(p);
  names.forEach((n, i) => n.classList.toggle("on", i === cur));
  titles.style.transform = `translateX(${innerWidth / 2 - 16 - names[cur].offsetLeft + titles.offsetLeft - 16 - names[cur].offsetWidth / 2}px)`;
}

/* =====================================================================
   6. Controls & Observers
   ===================================================================== */
const soundBtn = $("#soundBtn");
const themeBtn = $("#themeBtn");
soundBtn.onclick = () => {
  soundEnabled = !soundEnabled;
  soundBtn.textContent = soundEnabled ? "เสียง: เปิด" : "เสียง: ปิด";
  if (soundEnabled) playSfx("open");
  showToast(soundEnabled ? "เปิดเสียงแฟ้มแล้ว" : "ปิดเสียงแฟ้มแล้ว");
};
themeBtn.onclick = () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
  themeBtn.textContent = isDark ? "โหมดมืด" : "โหมดสว่าง";
};

addEventListener("scroll", draw, { passive: true });
addEventListener("resize", draw);
document.fonts.ready.then(draw);
draw();
shelf.addEventListener("transitionend", (e) => { e.target.style.transitionDelay = "0s"; });
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { $("#all").classList.add("in"); o.disconnect(); } }, { threshold: 0.25 }).observe($("#all"));