export type Vec3 = [number, number, number];

export type Projected = { x: number; y: number; z: number; s: number };
export type Orbit = { a: number; b: number; tilt: number; rot: number };
export const INITIAL_VIEW = { yaw: 0.34, pitch: 0.26 };
export const ORBITS: Orbit[] = [
  { a: 1.14, b: 0.87, tilt: 0.54, rot: 0.12 },
  { a: 1.39, b: 1.02, tilt: 0.92, rot: 1.03 },
  { a: 1.62, b: 1.12, tilt: 1.02, rot: -0.78 },
];
export const ORBIT_SPEEDS = [0.08, -0.065, 0.045];

export function rotate([x, y, z]: Vec3, yaw: number, pitch: number): Vec3 {
  const X = x * Math.cos(yaw) + z * Math.sin(yaw);
  const Z = -x * Math.sin(yaw) + z * Math.cos(yaw);
  return [X, y * Math.cos(pitch) - Z * Math.sin(pitch), y * Math.sin(pitch) + Z * Math.cos(pitch)];
}
export function project(point: Vec3, width: number, height: number, yaw: number, pitch: number): Projected {
  const [x, y, z] = rotate(point, yaw, pitch);
  const s = 3.8 / (3.8 - z);
  const radius = Math.min(width * 0.265, height * 0.32);
  return { x: width / 2 + x * radius * s, y: height / 2 - y * radius * s, z, s };
}
export function orbitPoint(orbit: Orbit, angle: number): Vec3 {
  const x = orbit.a * Math.cos(angle);
  const y = orbit.b * Math.sin(angle) * Math.cos(orbit.tilt);
  return [x * Math.cos(orbit.rot) - y * Math.sin(orbit.rot), x * Math.sin(orbit.rot) + y * Math.cos(orbit.rot), orbit.b * Math.sin(angle) * Math.sin(orbit.tilt)];
}
