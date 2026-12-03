const curtain = document.querySelector(".curtain");
const links = document.querySelectorAll("a");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

links.forEach(function (link) {
  link.addEventListener("click", function (event) {
    const href = link.getAttribute("href");

    if (
      reduceMotion ||
      link.target === "_blank" ||
      href.startsWith("mailto:") ||
      href.startsWith("#") ||
      link.hostname !== location.hostname
    ) {
      return;
    }

    const normalize = (path) => path.replace(/index\.html$/, "");

    if (normalize(link.pathname) === normalize(location.pathname)) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    event.preventDefault();
    sessionStorage.setItem("curtain", "1");
    curtain.classList.add("is-leaving");

    curtain.addEventListener(
      "animationend",
      function () {
        location.href = link.href;
      },
      { once: true },
    );
  });
});

curtain.addEventListener(
  "animationend",
  function () {
    document.documentElement.classList.remove("is-entering");
  },
  { once: true },
);

window.addEventListener("pageshow", function (event) {
  if (event.persisted) {
    curtain.classList.remove("is-leaving");
  }
});
