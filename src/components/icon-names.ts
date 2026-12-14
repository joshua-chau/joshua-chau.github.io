/**
 * Every icon in the sprite (public/pics/icons.svg), by its <symbol id>.
 * Keep this list in step with the sprite: add a name here when adding a symbol there.
 * Used to type <Icon name="..." /> and, later, content fields that name an icon.
 */
export const ICON_NAMES = [
  "github",
  "linkedin",
  "email",
  "download",
  "terminal",
  "lightbulb",
  "grad-cap",
  "code",
  "briefcase",
  "send",
  "cpu",
  "award",
  "volume",
  "check-square",
  "search",
  "navigation",
  "music",
  "users",
  "book-open",
  "flag",
  "globe",
  "heart",
  "menu",
  "close",
  "moon",
  "eye",
  "sun",
  "shield",
  "package",
  "file-text",
] as const;

export type IconName = (typeof ICON_NAMES)[number];
