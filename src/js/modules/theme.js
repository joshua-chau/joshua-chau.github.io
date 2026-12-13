/**
 * Initializes theme toggling functionality (Light, Dark, Eye-protection).
 * Saves user preference to localStorage and updates DOM classes and ARIA labels.
 */
import { THEME_CYCLE, THEME_STORAGE_KEY } from "./constants.js";

/**
 * Map each theme to the name of the theme the button switches to next.
 * The button's icon and visible label are in the HTML (one per theme) and
 * CSS shows the right one, so they're correct before this script runs.
 */
const NEXT_LABEL = {
  light: "Dark mode",
  dark: "Eye protection",
  "eye-protection": "Light mode",
};

export function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const nextLabel = NEXT_LABEL[theme] || NEXT_LABEL.light;
      const switchText = `Switch to ${nextLabel.toLowerCase()}`;
      themeToggle.title = switchText;
      themeToggle.setAttribute("aria-label", switchText);
    }
  }

  applyTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      const idx = THEME_CYCLE.indexOf(current);
      const next = THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
      localStorage.setItem(THEME_STORAGE_KEY, next);
      applyTheme(next);
    });
  }

  // Listen for OS theme changes
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        applyTheme(e.matches ? "dark" : "light");
      }
    });
}
