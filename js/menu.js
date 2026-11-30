const btn = document.querySelector(".hamburger");
const menu = document.querySelector("#menu");

function updateButton(isOpen) {
  btn.setAttribute("aria-expanded", String(isOpen));
  btn.setAttribute(
    "aria-label",
    isOpen ? "メニューを閉じる" : "メニューを開く",
  );
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    menu.classList.remove("is-open");
    updateButton(false);
  }
});

btn.addEventListener("click", function () {
  menu.classList.toggle("is-open");
  const isOpen = menu.classList.contains("is-open");
  updateButton(isOpen);
});
