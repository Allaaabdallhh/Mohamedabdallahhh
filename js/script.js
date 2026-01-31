/* ==============================
   THEME TOGGLE (LIGHT / DARK)
================================ */
const themeBtn = document.querySelector(".theme-toggle");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    themeBtn.innerHTML = document.body.classList.contains("light")
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  });
}

/* ==============================
   LANGUAGE TOGGLE (AR / EN)
================================ */
const langBtn = document.querySelector(".lang-toggle");
let isEnglish = true;

if (langBtn) {
  langBtn.addEventListener("click", () => {
    isEnglish = !isEnglish;

    document.querySelectorAll("[data-en]").forEach(el => {
      el.innerHTML = isEnglish
        ? el.getAttribute("data-en")
        : el.getAttribute("data-ar");
    });

    // اتجاه الصفحة
    document.body.dir = isEnglish ? "ltr" : "rtl";
  });
}

/* ==============================
   MOUSE LIGHT EFFECT
================================ */
const mouseLight = document.querySelector(".mouse-light");

if (mouseLight) {
  document.addEventListener("mousemove", e => {
    mouseLight.style.left = e.clientX + "px";
    mouseLight.style.top  = e.clientY + "px";
  });
}
