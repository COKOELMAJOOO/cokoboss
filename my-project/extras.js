// ของตกแต่งหน้าเว็บ ตัวเลขนับจาก works ใน script.js ให้เอง
const myNote = "แฟ้มทุกเล่มคืองานที่ลงมือทำจริง ลองหยิบมาเปิดดูได้เลย"; // แก้ข้อความโน้ตตรงนี้
(() => {
  const el = (cls, html, parent) => {
    const d = document.createElement("div");
    d.className = cls;
    d.innerHTML = html;
    parent.append(d);
    return d;
  };
  const done = works.filter((w) => w.status !== "review").length;
  const types = [...new Set(works.map((w) => w.type))];

  el("deco note", `<b>โน้ตจากเจ้าของแฟ้ม</b><p>${myNote}</p>`, stage);

  const card = el("deco card", `
    <b>บัตรดัชนี</b>
    <dl>
      <dt>ผลงานทั้งหมด</dt><dd>${works.length}</dd>
      <dt>สำเร็จแล้ว</dt><dd>${done}</dd>
      <dt>กำลังตรวจสอบ</dt><dd>${works.length - done}</dd>
    </dl>
    <p>${types.map((t) => `<span>${t}</span>`).join("")}</p>
    ${works.length ? `<button type="button">สุ่มหยิบแฟ้ม</button>` : ""}`, stage);
  const btn = card.querySelector("button");
  if (btn) btn.onclick = () => {
    const i = Math.floor(Math.random() * works.length);
    show(works[i], btn);
  };

  el("deco hint", "เลื่อนลงเพื่อพลิกแฟ้ม ↓", stage);

  // ช่องว่างบนชั้น จะลดลงเองเมื่อเพิ่มผลงาน
  for (let i = works.length; i < 10; i++) el("slot", `<span>ช่องที่ ${i + 1} รอผลงาน</span>`, shelf);
})();

// ฟองสบู่ส่องรูปที่ซ่อนอยู่ในส่วนหัว: ภูเขาซ้าย อนิเมะขวา
(() => {
  const head = document.querySelector("header");
  const peek = document.createElement("div");
  peek.className = "peek";
  peek.innerHTML = '<i class="peek-l"></i><i class="peek-r"></i><i class="peek-seam"></i>';
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  head.prepend(peek);
  // ถ้าหารูปไม่เจอ ให้บอกชื่อไฟล์ในฟองสบู่
  [[".peek-l", "iuiuiu.jpg"], [".peek-r", "youoppp.jpg"]].forEach(([sel, name]) => {
    const test = new Image();
    test.onerror = () => {
      const side = peek.querySelector(sel);
      side.classList.add("missing");
      side.dataset.msg = "ไม่พบไฟล์ assets/" + name;
    };
    test.src = "./assets/" + name;
  });
  head.append(bubble);
  const move = (e) => {
    const r = head.getBoundingClientRect();
    head.style.setProperty("--mx", e.clientX - r.left + "px");
    head.style.setProperty("--my", e.clientY - r.top + "px");
    head.classList.add("peeking");
  };
  head.addEventListener("pointermove", move);
  head.addEventListener("pointerdown", move);
  head.addEventListener("pointerleave", () => head.classList.remove("peeking"));
})();
