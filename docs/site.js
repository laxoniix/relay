const $ = (s) => document.querySelector(s);
const choices = [...document.querySelectorAll("#views button")];
const variants = [$("#theme"), $("#language")];
const dialog = $("#viewer");
const frame = $("#screen");
let index = 0;
function switchScreen(i, variant) {
  index = (i + choices.length) % choices.length;
  const current = choices[index];
  for (const choice of choices)
    choice.setAttribute("aria-pressed", String(choice === current));
  for (const select of variants)
    if (variant !== select) select.selectedIndex = 0;
  const name =
    current.textContent +
    (variant ? " · " + variant.selectedOptions[0].textContent : "");
  const file = "preview/" + (variant?.value || current.dataset.img) + ".webp";
  frame.src = file;
  frame.alt = "Teleforge desktop · " + name;
  $("#position").textContent = $("#caption").textContent = name;
  $("#counter").textContent = index + 1 + " / " + choices.length;
  if (dialog.open) loadLarge();
}
choices.forEach((button, i) =>
  button.addEventListener("click", () => switchScreen(i)),
);
variants.forEach((select) =>
  select.addEventListener("change", () => switchScreen(0, select)),
);
document
  .querySelectorAll("[data-step]")
  .forEach((b) =>
    b.addEventListener("click", () =>
      switchScreen(index + Number(b.dataset.step)),
    ),
  );
$("#show-builder").addEventListener("click", () =>
  switchScreen(choices.findIndex((x) => x.dataset.img === "builder")),
);
function loadLarge() {
  $("#big").src = frame.src;
  $("#big").alt = frame.alt;
  $("#caption").textContent = $("#position").textContent;
  $(".pan").scrollTo(0, 0);
}
function zoom() {
  loadLarge();
  dialog.showModal();
}
$("#zoom").onclick = $("#full").onclick = zoom;
$("#close").onclick = () => dialog.close();
dialog.addEventListener("click", (ev) => {
  if (ev.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (
    ev.clientX < box.left ||
    ev.clientX > box.right ||
    ev.clientY < box.top ||
    ev.clientY > box.bottom
  )
    dialog.close();
});
dialog.addEventListener("keydown", (ev) => {
  if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
    ev.preventDefault();
    switchScreen(index + (ev.key === "ArrowLeft" ? -1 : 1));
  }
});
function estimate() {
  let n = Number($("#kept").value);
  $("#count").textContent = n;
  let tasks = Number($("#summary").checked) + Number($("#translate").checked);
  $("#combine").disabled = tasks < 2;
  const cost = n * ($("#combine").checked ? Math.min(1, tasks) : tasks);
  $("#cost").textContent = cost + (cost === 1 ? " call/day" : " calls/day");
}
$(".estimate").addEventListener("input", estimate);
estimate();
const copy = $("#copy");
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText($("code").textContent);
    copy.textContent = "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("code"));
    const s = window.getSelection();
    s.removeAllRanges();
    s.addRange(range);
    copy.textContent = "Selected";
  }
  setTimeout(() => (copy.textContent = "Copy"), 1800);
};

// Draw a static interference pattern along the edge of the window.
function wave() {
  const canvas = $("#waves");
  let w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  const stacked = w <= 960;
  let bottom =
    $(".exhibit").getBoundingClientRect().top -
    canvas.getBoundingClientRect().top +
    frame.clientHeight;
  const scale = Math.min(1.2, Math.max(0.55, w / 1450));
  const top = bottom - frame.clientHeight;
  const edge = ctx.createRadialGradient(
    w * 0.7,
    top + 32,
    0,
    w * 0.7,
    top + 32,
    w * 0.48,
  );
  edge.addColorStop(0, "rgba(137,106,238,.27)");
  edge.addColorStop(0.78, "rgba(109,70,215,.04)");
  edge.addColorStop(1, "rgba(61,40,120,0)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, w, h);
  const gap = stacked ? 3.6 : 4;
  const rows = stacked ? 48 : 95;
  for (let j = 0; j < rows; j++) {
    const v = j / rows;
    for (let i = 0; i < w / gap; i++) {
      const x = i * gap,
        t = x / w;
      const tilt = (v - 0.5) * 125;
      let y =
        top + scale * (tilt + Math.sin(t * 6 + v * 2.1) * 110 + 50 - 60 * t);
      let fade = 1;
      if (!stacked) {
        const u = t + v * 0.062;
        const bend = Math.exp(-Math.pow((u - 0.29) * 8.4, 2));
        const crest = Math.exp(-Math.pow((u - 0.6) * 6.6, 2));
        const curve =
          bottom + scale * (48 * Math.cos(t * 14 + v * 3) - 78 * bend + 40);
        const height =
          (bottom - top) * Math.min(1, Math.max(0, (u - 0.26) * 3));
        y =
          curve -
          height +
          scale *
            (tilt * 2 + Math.cos(16 * u + v * 2) * 70 - 110 * crest - 120 * t);
        fade = Math.min(
          1,
          t * 5,
          Math.max(0, (bottom + 68 - y) / 80),
          Math.max(0, y / 24),
        );
        if (t < 0.39)
          fade *= Math.min(
            1,
            Math.max(0, (y - bottom + 125) / 110) + Math.max(0, (t - 0.29) * 9),
          );
      }
      const value =
        (0.45 + 0.55 * Math.sin(v * Math.PI)) *
        (0.58 + 0.42 * Math.cos(t * 13 + v * 2.95));
      if (y < 0 || y > bottom + 67 || fade < 0.03) continue;
      ctx.globalAlpha = 0.88 * value * fade;
      ctx.fillStyle =
        j % 17 === 0 ? "#eee8ff" : j % 3 === 1 ? "#bfb0f4" : "#916bf5";
      const size = 0.6 + 1.65 * value;
      ctx.fillRect(x, y, size, size);
    }
  }
  ctx.globalAlpha = 1;
}
const observer = new ResizeObserver(wave);
observer.observe($(".stage"));
observer.observe(frame);
wave();
