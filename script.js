// =========================================================
// ข้อมูลผลงานทั้งหมด (แก้ไข / เพิ่มโปรเจกต์ใหม่ได้ที่นี่)
// =========================================================
const PROJECTS = [
  {
    id: "01",
    year: "2026",
    category: "โปรเจกต์เริ่มต้น • หลักฐานชิ้นแรก",
    title: "ชิ้นงาน 01 — รากฐานและโครงสร้างส่วนตัว",
    summary:
      "บันทึกขั้นตอนการออกแบบและประกอบโครงสร้างเว็บไซต์คลังสะสมผลงานส่วนตัวด้วย HTML, CSS และ JavaScript แยกไฟล์ชัดเจน",
    tags: ["HTML", "CSS", "JavaScript", "Git"],
    gradientDark:
      "radial-gradient(circle at 30% 25%, rgba(216,164,92,0.34), rgba(20,18,16,0.95) 75%)",
    gradientLight:
      "radial-gradient(circle at 30% 25%, rgba(188,134,64,0.28), rgba(242,235,222,0.98) 75%)",
    sections: [
      {
        heading: "แนวคิดและเป้าหมาย",
        text: "ตั้งใจสร้างพื้นที่เก็บผลงานที่ใช้งานเฉพาะตัว เน้นบรรยากาศอบอุ่น ลึกลับ และมีมิติของฉากหลังทั้งในโหมดมืดและโหมดสว่าง โดยเริ่มปั้นจากชิ้นงาน 01 ให้สมบูรณ์ก่อนค่อยขยายต่อไปยังชิ้นถัดไป",
      },
      {
        heading: "โครงสร้างไฟล์ที่ใช้",
        text: "แยกโค้ดออกเป็น 3 ไฟล์หลัก คือ index.html, style.css และ script.js เพื่อให้ดูแลง่ายและอัปโหลดขึ้น GitHub ผ่าน Git Bash ได้สะดวกโดยไม่ต้องพึ่งฝั่งเซิร์ฟเวอร์",
      },
    ],
  },
  {
    id: "02",
    year: "2026",
    category: "ต้นแบบ • การจัดวางและมิติภาพ",
    title: "ชิ้นงาน 02 — พื้นที่ทดลองและบันทึกแนวคิด",
    summary:
      "สำรวจการจัดวางองค์ประกอบแบบ 2 คอลัมน์ที่ผสานเส้นเวลาแนวตั้งเข้ากับกรอบแสดงตัวอย่าง 3 มิติ",
    tags: ["UI Design", "3D Tilt", "Archive"],
    gradientDark:
      "radial-gradient(circle at 75% 30%, rgba(164,126,84,0.36), rgba(18,16,15,0.95) 75%)",
    gradientLight:
      "radial-gradient(circle at 75% 30%, rgba(154,101,37,0.24), rgba(238,231,218,0.98) 75%)",
    sections: [
      {
        heading: "ที่มาของดีไซน์",
        text: "นำจุดเด่นของห้องนิทรรศการที่สงบนิ่งมารวมเข้ากับสมุดบันทึกเส้นเวลา เพื่อให้ไล่อ่านแต่ละโปรเจกต์ได้เป็นลำดับ ขณะที่กรอบขวาช่วยดึงความสนใจไปยังชิ้นงานที่กำลังเลือก",
      },
      {
        heading: "สิ่งที่พร้อมต่อยอด",
        text: "สามารถเปลี่ยนพื้นที่แสดงภาพจำลองด้านบนให้เป็นภาพถ่ายจริง สกรีนช็อต หรือลิงก์ไปยังหน้าเฉพาะของแต่ละโปรเจกต์ได้ทันที",
      },
    ],
  },
  {
    id: "03",
    year: "2026",
    category: "บันทึกเพิ่มเติม • รอเติมผลงานจริง",
    title: "ชิ้นงาน 03 — พื้นที่สำหรับโปรเจกต์ถัดไป",
    summary:
      "สล็อตว่างที่เตรียมไว้รองรับผลงานชิ้นใหม่ในอนาคต สามารถคัดลอกโครงสร้างใน script.js เพื่อเพิ่มรายการ 04, 05 ต่อได้ไม่จำกัด",
    tags: ["Upcoming", "Personal"],
    gradientDark:
      "radial-gradient(circle at 50% 80%, rgba(120,104,88,0.38), rgba(17,16,15,0.95) 75%)",
    gradientLight:
      "radial-gradient(circle at 50% 80%, rgba(132,118,98,0.26), rgba(240,234,222,0.98) 75%)",
    sections: [
      {
        heading: "วิธีเพิ่มโปรเจกต์ใหม่",
        text: "เปิดไฟล์ script.js แล้วคัดลอกออบเจกต์ในตัวแปร PROJECTS มาวางต่อท้าย เปลี่ยนเลข id ชื่อเรื่อง คำอธิบาย และข้อความใน sections รายการจะปรากฏในหน้าเว็บอัตโนมัติ",
      },
    ],
  },
];

// =========================================================
// อ้างอิง DOM Elements
// =========================================================
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");
const timelineList = document.getElementById("timelineList");

const stageCard = document.getElementById("stageCard");
const stageIndex = document.getElementById("stageIndex");
const stageYear = document.getElementById("stageYear");
const visualArt = document.getElementById("visualArt");
const stageCategory = document.getElementById("stageCategory");
const stageTitle = document.getElementById("stageTitle");
const stageSummary = document.getElementById("stageSummary");
const stageOpenBtn = document.getElementById("stageOpenBtn");

const detailOverlay = document.getElementById("detailOverlay");
const detailBackdrop = document.getElementById("detailBackdrop");
const detailCloseBtn = document.getElementById("detailCloseBtn");
const detailCode = document.getElementById("detailCode");
const detailVisual = document.getElementById("detailVisual");
const detailCategory = document.getElementById("detailCategory");
const detailTitle = document.getElementById("detailTitle");
const detailLead = document.getElementById("detailLead");
const detailTags = document.getElementById("detailTags");
const detailBody = document.getElementById("detailBody");

let activeProject = PROJECTS[0];

// =========================================================
// ระบบสลับ Dark / Light Mode (จำค่าไว้ใน localStorage)
// =========================================================
function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  themeLabel.textContent = theme === "dark" ? "โหมดมืด" : "โหมดสว่าง";
  localStorage.setItem("archive-theme", theme);
  updateStageVisual(activeProject);
}

const savedTheme = localStorage.getItem("archive-theme") || "dark";
themeToggle.addEventListener("click", () => {
  const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

// =========================================================
// สร้างรายการเส้นเวลาฝั่งซ้าย & อัปเดตกรอบแสดงผลฝั่งขวา
// =========================================================
function updateStageVisual(project) {
  const isDark = htmlEl.getAttribute("data-theme") === "dark";
  visualArt.style.background = isDark
    ? project.gradientDark
    : project.gradientLight;
  visualArt.textContent = project.id;
}

function selectProject(project) {
  activeProject = project;

  document.querySelectorAll(".timeline-item").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.id === project.id);
  });

  stageIndex.textContent = project.id;
  stageYear.textContent = project.year;
  stageCategory.textContent = project.category;
  stageTitle.textContent = project.title;
  stageSummary.textContent = project.summary;
  updateStageVisual(project);
}

function renderTimeline() {
  timelineList.innerHTML = "";
  PROJECTS.forEach((project) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "timeline-item";
    btn.dataset.id = project.id;
    btn.innerHTML = `
      <div class="item-top">
        <span class="item-index">${project.id}</span>
        <span>${project.year}</span>
      </div>
      <h2 class="item-title">${project.title}</h2>
      <p class="item-desc">${project.summary}</p>
      <div class="item-tags">
        ${project.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
    `;

    btn.addEventListener("mouseenter", () => selectProject(project));
    btn.addEventListener("focus", () => selectProject(project));
    btn.addEventListener("click", () => {
      selectProject(project);
      openDetail(project);
    });

    timelineList.appendChild(btn);
  });
}

// =========================================================
// หน้ารายละเอียดโปรเจกต์ (Modal)
// =========================================================
function openDetail(project) {
  const isDark = htmlEl.getAttribute("data-theme") === "dark";
  detailCode.textContent = `PROJECT ${project.id} • ${project.year}`;
  detailVisual.style.background = isDark
    ? project.gradientDark
    : project.gradientLight;
  detailVisual.textContent = project.id;
  detailCategory.textContent = project.category;
  detailTitle.textContent = project.title;
  detailLead.textContent = project.summary;
  detailTags.innerHTML = project.tags
    .map((t) => `<span class="tag">${t}</span>`)
    .join("");
  detailBody.innerHTML = project.sections
    .map(
      (sec) => `
      <div class="detail-section">
        <h3>${sec.heading}</h3>
        <p>${sec.text}</p>
      </div>
    `
    )
    .join("");

  detailOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDetail() {
  detailOverlay.hidden = true;
  document.body.style.overflow = "";
}

stageOpenBtn.addEventListener("click", () => openDetail(activeProject));
detailCloseBtn.addEventListener("click", closeDetail);
detailBackdrop.addEventListener("click", closeDetail);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !detailOverlay.hidden) closeDetail();
});

// =========================================================
// เอฟเฟกต์ 3D Tilt บนกรอบนิทรรศการ & Parallax ฉากหลัง
// =========================================================
stageCard.addEventListener("mousemove", (e) => {
  const rect = stageCard.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  stageCard.style.transform = `rotateY(${x * 8}deg) rotateX(${y * -8}deg)`;
});

stageCard.addEventListener("mouseleave", () => {
  stageCard.style.transform = "rotateY(0deg) rotateX(0deg)";
});

const frame1 = document.querySelector(".frame-1");
const frame2 = document.querySelector(".frame-2");
window.addEventListener("mousemove", (e) => {
  const nx = e.clientX / window.innerWidth - 0.5;
  const ny = e.clientY / window.innerHeight - 0.5;
  if (frame1) frame1.style.transform = `rotate(14deg) translate(${nx * 24}px, ${ny * 20}px)`;
  if (frame2) frame2.style.transform = `rotate(-18deg) translate(${nx * -28}px, ${ny * -24}px)`;
});

// =========================================================
// ฝุ่นแสง / ดวงดาวละเอียดบนฉากหลัง (Canvas)
// =========================================================
const canvas = document.getElementById("bgParticles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = Array.from({ length: 42 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.6 + 0.4,
    vy: Math.random() * 0.25 + 0.08,
    alpha: Math.random() * 0.45 + 0.15,
  }));
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isDark = htmlEl.getAttribute("data-theme") === "dark";
  particles.forEach((p) => {
    p.y -= p.vy;
    if (p.y < -4) {
      p.y = canvas.height + 4;
      p.x = Math.random() * canvas.width;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = isDark
      ? `rgba(216, 164, 92, ${p.alpha})`
      : `rgba(154, 101, 37, ${p.alpha * 0.65})`;
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", resizeCanvas);

// เริ่มต้นทำงาน
renderTimeline();
applyTheme(savedTheme);
selectProject(PROJECTS[0]);
resizeCanvas();
animateParticles();