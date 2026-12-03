const today = document.getElementById("today");
const now = new Date();
today.textContent = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
document.getElementById("year").textContent = now.getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mainNav.classList.remove("open")));

let language = "ha";
const languageBtn = document.getElementById("languageBtn");
languageBtn.addEventListener("click", () => {
  language = language === "ha" ? "en" : "ha";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-ha][data-en]").forEach(el => {
    el.textContent = el.dataset[language];
  });
  languageBtn.textContent = language === "ha" ? "EN" : "HA";
});