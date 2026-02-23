export function toDegrees(rad: number) {
  return (rad * 180) / Math.PI;
}

export function toRadians(deg: number) {
  return (deg * Math.PI) / 180;
}

export function normalizeAngle(angle: number) {
  let a = angle % 360;
  if (a <= -180) a += 360;
  if (a > 180) a -= 360;
  return a;
}

export function pointToAngle(cx: number, cy: number, px: number, py: number) {
  return toDegrees(Math.atan2(py - cy, px - cx));
}
