// Dark mode is DEFAULT. Saves preference in localStorage.
(function () {
  const KEY = "ergo-theme";
  const body = document.body;

  function applyTheme(theme) {
    const isLight = theme === "light";
    body.classList.toggle("light-mode", isLight);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = isLight ? "🌙 Dark Mode" : "☀️ Light Mode";
      btn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    }
  }

  const saved = localStorage.getItem(KEY) || "dark";
  applyTheme(saved);

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(localStorage.getItem(KEY) || "dark");
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        const next = body.classList.contains("light-mode") ? "dark" : "light";
        localStorage.setItem(KEY, next);
        applyTheme(next);
      });
    }
  });
})();
