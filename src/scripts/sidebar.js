/**
 * Initializes sidebar toggling logic, including desktop expansion
 * and mobile overlay handling. Automatically resets states on layout breaks.
 *
 * On phones the open menu acts like a dialog: focus moves to its first link, the page
 * behind it can't be focused or read (inert), and Escape, the backdrop or the menu button
 * close it, returning focus to the menu button.
 */
import { MOBILE_BREAKPOINT, SIDEBAR_STORAGE_KEY } from "./constants.js";
import { setIcon } from "./utils.js";

export function initSidebar() {
  const sidebar = document.getElementById("appSidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const sidebarExpandBtn = document.getElementById("sidebarExpandBtn");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");

  if (!sidebar) return;

  function isMobileOpen() {
    return document.body.classList.contains("sidebar-open");
  }

  function updateMobileToggleLabel() {
    if (!sidebarToggle) return;
    const label = isMobileOpen() ? "Close sidebar" : "Open sidebar";
    sidebarToggle.title = label;
    sidebarToggle.setAttribute("aria-label", label);
  }

  function updateDesktopToggleLabel() {
    if (!sidebarExpandBtn) return;
    const isExpanded = sidebar.classList.contains("expanded");
    const label = isExpanded ? "Close sidebar" : "Expand sidebar";
    sidebarExpandBtn.title = label;
    sidebarExpandBtn.setAttribute("aria-label", label);
  }

  // Set initial desktop label
  updateDesktopToggleLabel();

  // Desktop: toggle expanded state via the button at the top of the rail
  // (on phones that button is hidden under the mobile menu button).
  function toggleDesktopExpand() {
    sidebar.classList.toggle("expanded");
    const isExpanded = sidebar.classList.contains("expanded");
    localStorage.setItem(SIDEBAR_STORAGE_KEY, isExpanded ? "true" : "false");
    updateDesktopToggleLabel();
  }

  /** Everything on the page except the menu, its button and its backdrop. */
  function pageBehindMenu() {
    return [...document.body.children].filter(
      (el) => el !== sidebar && el !== sidebarToggle && el !== sidebarBackdrop,
    );
  }

  /** Mobile: open or close the menu. */
  function setMobileOpen(open) {
    if (open === isMobileOpen()) return;
    // Focus inside the menu would be lost when it disappears: move it to the menu button.
    const focusWasInMenu = sidebar.contains(document.activeElement);

    document.body.classList.toggle("sidebar-open", open);
    if (sidebarToggle) setIcon(sidebarToggle, open ? "close" : "menu");
    updateMobileToggleLabel();
    pageBehindMenu().forEach((el) => (el.inert = open));

    if (open) {
      sidebar.querySelector("nav a")?.focus({ preventScroll: true });
    } else if (focusWasInMenu) {
      sidebarToggle?.focus();
    }
  }

  if (sidebarExpandBtn) {
    sidebarExpandBtn.addEventListener("click", toggleDesktopExpand);
  }

  // Mobile menu button
  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => setMobileOpen(!isMobileOpen()));
  }

  // Backdrop click closes mobile sidebar
  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", () => setMobileOpen(false));
  }

  // Escape closes the mobile menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMobileOpen()) {
      setMobileOpen(false);
      sidebarToggle?.focus();
    }
  });

  // Menu links are plain links and navigate on their own. (A click handler that set
  // window.location.href was removed in the migration: it also navigated the current
  // tab on Ctrl+click, which should only open a new tab.)

  // Close the mobile menu when the window widens to the desktop layout
  const mediaQuery = window.matchMedia(`(min-width: ${MOBILE_BREAKPOINT + 1}px)`);
  mediaQuery.addEventListener("change", (e) => {
    if (e.matches) setMobileOpen(false);
  });
}
