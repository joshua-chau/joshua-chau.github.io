/**
 * Changes the sprite icon (/pics/icons.svg) shown inside an element, e.g.
 * setIcon(button, "close"). Only the icon's name changes: the <svg> and its classes
 * (size, colour) stay as written in the markup (src/components/Icon.astro).
 * @param {Element} el - The element that contains the icon.
 * @param {string} name - The sprite symbol id.
 */
export function setIcon(el, name) {
  const use = el.querySelector("svg use");
  if (use) use.setAttribute("href", `/pics/icons.svg#${name}`);
}
