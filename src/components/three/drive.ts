/**
 * Shared, mutable drive values written by GSAP/ScrollTrigger outside React and
 * read every frame by the 3D scene. Kept separate from the scene module so
 * pages can create one without pulling three.js into the main bundle.
 *  - fly:    0 → 1 camera travels from orbit, through the core's centre
 *  - settle: 0 → 1 rings align into one plane and come to rest ("finished product")
 *  - pointer: normalised cursor position (-1..1)
 */
export type CoreDrive = { fly: number; settle: number; pointer: { x: number; y: number } };
export const createDrive = (): CoreDrive => ({ fly: 0, settle: 0, pointer: { x: 0, y: 0 } });
