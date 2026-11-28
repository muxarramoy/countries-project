const themeBtn = document.querySelector(".header-button");
const themeLabel = themeBtn ? themeBtn.querySelectorAll("span")[1] : null;
const searchInput = document.getElementById("searchInput");
const flagCards = document.querySelectorAll(".flag-card");

const THEME_KEY = "darkMode";

function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  if (themeLabel) {
    themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
  }
  localStorage.setItem(THEME_KEY, isDark ? "true" : "false");
}

// Sahifa yangilanganda ham saqlangan rejimni tiklash
applyTheme(localStorage.getItem(THEME_KEY) === "true");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");
    applyTheme(isDark);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();

    flagCards.forEach((card) => {
      const h3 = card.querySelector("h3");
      const name = h3 ? h3.textContent.trim().toLowerCase() : "";
      card.classList.toggle("is-hidden", !name.includes(query));
    });
  });
}
