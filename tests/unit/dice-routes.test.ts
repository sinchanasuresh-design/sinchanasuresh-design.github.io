import { describe, expect, it } from 'vitest';
import { FACE_ROTATION, nextThrow } from '../../src/lib/logic/dice';
import { idFor, legacyHashTarget, urlFor } from '../../src/lib/routes';
import { tickStep, zoomWindow } from '../../src/lib/logic/timeline';

describe('sketchbook dice', () => {
  it('always lands flat on a new face with a new artwork', () => {
    let face = 0,
      art = 0,
      spin = { rx: 0, ry: 0, rz: 0 };
    for (let i = 0; i < 500; i++) {
      const t = nextThrow(face, art, 11, spin);
      expect(t.face).not.toBe(face);
      expect(t.art).not.toBe(art);
      expect(t.rest).toEqual(FACE_ROTATION[t.face]);
      expect(Math.abs((((t.rx - t.rest[0]) % 360) + 360) % 360)).toBe(0); // whole turns only: lands square
      expect(Math.abs(t.rz % 360)).toBe(0);
      face = t.face;
      art = t.art;
      spin = { rx: t.rest[0], ry: t.rest[1], rz: 0 };
    }
  });
});

describe('addresses', () => {
  it('maps page ids to addresses and back', () => {
    expect(urlFor('home')).toBe('/');
    expect(urlFor('work-bandwidth-auction')).toBe('/work/bandwidth-auction/');
    expect(idFor('/work/svastha/')).toBe('work-svastha');
    expect(idFor('/about')).toBe('about');
  });
  it('old #links still find their page', () => {
    expect(legacyHashTarget('#work-auction')).toBe('/work/bandwidth-auction/');
    expect(legacyHashTarget('#work-file-share')).toBe('/work/file-share/');
    expect(legacyHashTarget('#about')).toBe('/about/');
    expect(legacyHashTarget('#home')).toBeNull();
  });
});

describe('auction timeline', () => {
  it('zoom windows stay inside 11:00–19:00', () => {
    expect(zoomWindow(8)).toEqual([11, 19]);
    expect(zoomWindow(4)).toEqual([13, 17]);
    expect(zoomWindow(1)).toEqual([14.5, 15.5]);
    expect(tickStep(1)).toBeCloseTo(1 / 6);
  });
});
