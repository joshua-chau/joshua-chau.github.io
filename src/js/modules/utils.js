/**
 * Converts a string into a URL-friendly slug.
 * @param {string} text - The string to slugify.
 * @returns {string} The slugified string.
 */
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s\-–—]/g, "")
    .replace(/\s+/g, "-")
    .replace(/\-+/g, "-")
    .trim();
}

/**
 * Updates the footer copyright year to the current calendar year.
 */
export function updateYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Replaces an element's contents with an icon from the SVG sprite
 * (/pics/icons.svg), e.g. setIcon(button, "menu").
 * @param {Element} el - The element to put the icon in.
 * @param {string} name - The sprite symbol id.
 */
export function setIcon(el, name) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "ui-icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(SVG_NS, "use");
  use.setAttribute("href", `/pics/icons.svg#${name}`);
  svg.appendChild(use);
  el.replaceChildren(svg);
}
