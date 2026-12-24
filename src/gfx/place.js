// The camera's sums, kept free of any library: where a spot in the world lands on the picture, and back.
export const TILT = 55 * Math.PI / 180, DIST = 90, FW = 11.8, FV = 24.6, ST = Math.sin(TILT), CT = Math.cos(TILT), NEAR = 60, FAR = 125, WATER = -0.34;
const EY = DIST * ST, EZ = DIST * CT;
export function project(x, y, z) { const ry = y - EY, rz = z - EZ, zc = -ry * ST - rz * CT; return [x / zc * DIST, (ry * CT - rz * ST) / zc * DIST]; }
export function unproject(sx, sy, h = 0) { const py = sy * CT, pz = -sy * ST, t = (h - EY) / (py - EY); return [sx * t, EZ + t * (pz - EZ)]; }
