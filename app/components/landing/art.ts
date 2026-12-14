/*
  Nathan's hand-drawn artwork, and where each piece sits in the 320×200 storyboard frames.
  Each drawing is placed by its bottom-centre point and its height; the width follows
  from the drawing's own proportions. The old crayon vector frogs and parts were taken
  out of frames.ts and these go in their place.
*/

export type ArtName =
  | "frog-front-sit" | "frog-side-sit" | "frog-leap"
  | "tall-frog-hold" | "tall-frog-lift" | "guide-frog"
  | "desk-frog" | "desk-furniture" | "guide-table" | "frog-head"
  | "part-jar" | "part-battery" | "part-esp32" | "part-cord";

/** Pixel size of each drawing, so its proportions are known before it loads. */
export const ART_SIZE: Record<ArtName, [number, number]> = {
  "frog-front-sit": [365, 310],
  "frog-side-sit": [406, 317],
  "frog-leap": [873, 309],
  "tall-frog-hold": [517, 1097],
  "tall-frog-lift": [649, 1089],
  "guide-frog": [557, 1089],
  "desk-frog": [1360, 1195],
  "desk-furniture": [1360, 1195],
  "guide-table": [1360, 1195],
  "frog-head": [281, 225],
  "part-jar": [294, 217],
  "part-battery": [161, 274],
  "part-esp32": [131, 199],
  "part-cord": [71, 190],
};

export const artSrc = (n: ArtName) => `/art/${n}.webp`;

export type Placement = {
  art: ArtName;
  /** bottom-centre of the drawing, in frame units */
  cx: number;
  by: number;
  /** height in frame units */
  h: number;
  flip?: boolean;
  /** degrees, about the drawing's centre */
  rot?: number;
  /** breathes on the first or second beat (so a crowd doesn't all breathe together) */
  breathe?: "a" | "b";
  /** a part on the parts slide: wiggles on hover */
  part?: boolean;
};

export function box(p: Placement) {
  const [iw, ih] = ART_SIZE[p.art];
  const w = (p.h * iw) / ih;
  return { x: p.cx - w / 2, y: p.by - p.h, w, h: p.h };
}

// the desk scene, kept below the map headline
const DESK = { cx: 178, by: 212, h: 136 };

export const ART: Record<string, Placement[]> = {
  // intro: the real-looking frog sits facing us, turns, hops, lands and leaps into the water
  i_sit: [{ art: "frog-front-sit", cx: 160, by: 151, h: 25, breathe: "a" }],
  i_crouch: [{ art: "frog-side-sit", cx: 160, by: 151, h: 19, flip: true }],
  i_hop: [{ art: "frog-leap", cx: 160, by: 140, h: 18, rot: -12 }],
  i_land: [{ art: "frog-side-sit", cx: 186, by: 151, h: 21, flip: true }],
  i_leap1: [{ art: "frog-leap", cx: 173, by: 129, h: 23, rot: -18 }],
  // top of the jump: the same leaping frog, bigger as it comes towards us, levelling out before it drops
  i_leap2: [{ art: "frog-leap", cx: 170, by: 94, h: 30, rot: -4 }],
  // the same frog, down in the river
  cam_scene: [{ art: "frog-front-sit", cx: 127, by: 196, h: 66, breathe: "a" }],
  // four parts slide: the parts, and the frog swinging a camera
  parts: [
    { art: "part-jar", cx: 67, by: 146, h: 40, part: true },
    { art: "part-battery", cx: 129, by: 147, h: 52, part: true },
    { art: "part-esp32", cx: 191, by: 148, h: 38, part: true },
    { art: "part-cord", cx: 253.5, by: 152, h: 36, part: true },
  ],
  mini_hold: [{ art: "tall-frog-hold", cx: 287, by: 96, h: 42, breathe: "a" }],
  mini_lift: [{ art: "tall-frog-lift", cx: 289.5, by: 96, h: 42, breathe: "a" }],
  // build guide slide: the frog with its glasses and guide, beside a table with the parts laid out on it
  // the floor sits at y 178 so wide screens, which trim the bottom of the picture, still show it whole
  // the tabletop is 47% of the table drawing's height up from its feet, so it sits at y 135
  guide: [
    { art: "guide-table", cx: 105, by: 179, h: 97 },
    { art: "part-jar", cx: 99, by: 135, h: 14 },
    { art: "part-battery", cx: 118, by: 135, h: 17 },
    { art: "part-esp32", cx: 133, by: 135, h: 13 },
    { art: "part-cord", cx: 146, by: 135, h: 12 },
    { art: "guide-frog", cx: 201.5, by: 179, h: 134, breathe: "a" },
  ],
  mf_sit: [{ art: "frog-side-sit", cx: 296, by: 179, h: 13, flip: true, breathe: "b" }],
  // film what's really going on: one real-looking frog on the riverbed under the camera, among the rubbish
  friends: [{ art: "frog-front-sit", cx: 158, by: 175, h: 44, breathe: "a" }],
  // the map slide: the frog at its desk, breathing behind the furniture
  desk: [
    { art: "desk-frog", ...DESK, breathe: "a" },
    { art: "desk-furniture", ...DESK },
  ],
};

/** Where the monitor is in the desk drawing, for the screen flash. */
export const DESK_SCREEN = (() => {
  const b = box({ art: "desk-furniture", ...DESK });
  return { cx: b.x + b.w * 0.67, cy: b.y + b.h * 0.33, w: b.w * 0.34 };
})();
