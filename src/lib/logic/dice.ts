/* The sketchbook dice: every throw is random, but it always lands flat on a new face showing a new artwork. */
/** rotation that brings each face (front, back, right, left, top, bottom) to the front */
export const FACE_ROTATION: readonly (readonly [number, number])[] = [
  [0, 0],
  [0, 180],
  [0, -90],
  [0, 90],
  [-90, 0],
  [90, 0]
];

export type Random = () => number;
const int = (rnd: Random, min: number, max: number) => Math.floor(min + rnd() * (max - min + 1));

export interface Throw {
  face: number;
  art: number;
  /** spin while in the air (whole turns plus the face angle) */
  rx: number;
  ry: number;
  rz: number;
  /** the flat resting angle after it lands */
  rest: readonly [number, number];
  durationMs: number;
}

/** picks a face other than the one showing and an artwork other than the one showing */
export function nextThrow(
  curFace: number,
  curArt: number,
  artCount: number,
  prev: { rx: number; ry: number; rz: number },
  rnd: Random = Math.random
): Throw {
  let face: number;
  do {
    face = int(rnd, 0, 5);
  } while (face === curFace);
  let art: number;
  do {
    art = int(rnd, 0, artCount - 1);
  } while (artCount > 1 && art === curArt);
  const turns = () => 360 * int(rnd, 1, 4) * (rnd() < 0.5 ? -1 : 1);
  const [tx, ty] = FACE_ROTATION[face]!;
  const kx = Math.round((prev.rx + turns()) / 360) * 360,
    ky = Math.round((prev.ry + turns()) / 360) * 360;
  const rz = Math.round((prev.rz + turns()) / 360) * 360;
  return { face, art, rx: kx + tx, ry: ky + ty, rz, rest: [tx, ty], durationMs: Math.round(850 + rnd() * 450) };
}
