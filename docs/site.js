const preview = document.querySelector("figure img");
for (const button of document.querySelectorAll("[data-img]")) {
  button.addEventListener("click", () => {
    for (const item of document.querySelectorAll("[data-img]"))
      item.setAttribute("aria-pressed", String(item === button));
    preview.src = button.dataset.img + ".png";
    preview.alt = "Relay desktop sample channel · " + button.textContent;
  });
}
const copy = document.getElementById("copy");
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(
      document.querySelector("code").textContent,
    );
    copy.textContent = "Copied";
  } catch {
    const r = document.createRange();
    r.selectNodeContents(document.querySelector("code"));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(r);
    copy.textContent = "Selected";
  }
  setTimeout(() => (copy.textContent = "Copy"), 1800);
};
