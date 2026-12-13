/**
 * "My Storyline" timeline on the homepage, oldest first.
 *
 * Layout and colour come from each item's position: items alternate above and
 * below the line (first above), and node colours cycle through c1–c6, the six
 * colours defined in src/css/components/horizontal-timeline.css.
 */
import type { IconName } from "../components/icon-names";

export interface StorylineItem {
  /** Shown in bold, e.g. "2021" or "Present". */
  year: string;
  /** One short sentence. */
  text: string;
  /** Icon in the coloured node. */
  icon: IconName;
  /** Tooltip on the node. */
  title: string;
}

export const STORYLINE: readonly StorylineItem[] = [
  { year: "2002", text: "Hello World! The journey begins.", icon: "terminal", title: "Hello World" },
  { year: "2018", text: "Discovered a passion for technology.", icon: "lightbulb", title: "Discovery" },
  { year: "2021", text: "Began Engineering at U of T.", icon: "grad-cap", title: "University" },
  { year: "2022", text: "Started building software projects.", icon: "code", title: "Creation" },
  { year: "2023", text: "Entered the professional tech world.", icon: "briefcase", title: "Industry" },
  { year: "Present", text: "Learning and building the future.", icon: "send", title: "Present" },
];
