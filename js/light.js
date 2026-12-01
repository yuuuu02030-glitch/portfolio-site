if (window.matchMedia("(hover: hover)").matches) {
  const light = document.querySelector(".mouse-light");
  const litEls = document.querySelectorAll(".lit");

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  let lightX = mouseX;
  let lightY = mouseY;

  window.addEventListener("pointermove", function (event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  document.addEventListener("pointerover", function (event) {
    const isCard = event.target.closest(".contact-box") !== null;
    const isRow = event.target.closest(".work-row") !== null;
    const isLink = event.target.closest("a, button") !== null;

    light.classList.toggle("is-card", isCard);
    light.classList.toggle("is-row", isRow);
    light.classList.toggle("is-hover", isLink && !isCard && !isRow);
  });

  function moveLight() {
    lightX += (mouseX - lightX) * 0.06;
    lightY += (mouseY - lightY) * 0.06;

    document.documentElement.style.setProperty("--x", lightX + "px");
    document.documentElement.style.setProperty("--y", lightY + "px");

    litEls.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--lx", lightX - rect.left + "px");
      el.style.setProperty("--ly", lightY - rect.top + "px");
    });

    requestAnimationFrame(moveLight);
  }

  moveLight();
}
