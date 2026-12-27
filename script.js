const translations = {en: "العربية", ar: "English"};
const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
  langToggle.textContent = translations[lang];
  langToggle.setAttribute("aria-label", lang === "en" ? "Switch to Arabic" : "Switch to English");
  document.title = lang === "ar" ? "د. أحمد محمود عليوة | الملف الأكاديمي" : "Dr. Ahmed Mahmoud Elewa | Academic Profile";
  localStorage.setItem("site-language", lang);
}
langToggle.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "en" ? "ar" : "en");
});
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.querySelectorAll('[data-placeholder="true"]').forEach(a => {
  a.addEventListener("click", e => {
    if (a.getAttribute("href") === "#") {
      e.preventDefault();
      alert("Please add your verified profile URL in index.html before publishing.");
    }
  });
});
document.getElementById("year").textContent = new Date().getFullYear();
setLanguage(localStorage.getItem("site-language") || "en");
