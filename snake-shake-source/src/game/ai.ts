import { WORLD, type Snake } from './config';

export const angleDiff = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

const CELL = 96;
const GRID_WIDTH = Math.ceil(WORLD.width / CELL) + 2;
type Threat = { x: number; y: number; owner: number; index: number };
export type ThreatGrid = Map<number, Threat[]>;

const cellKey = (x: number, y: number) => Math.floor(x / CELL) + Math.floor(y / CELL) * GRID_WIDTH;

// Rebuilt at the AI's decision rate. Each turn checks only nearby body samples.
export function buildThreatGrid(snakes: Snake[]): ThreatGrid {
  const grid: ThreatGrid = new Map();
  for (const snake of snakes) {
    if (!snake.alive) continue;
    for (let i = 0; i < snake.points.length; i += 4) {
      const point = snake.points[i];
      const key = cellKey(point.x, point.y);
      let bucket = grid.get(key);
      if (!bucket) { bucket = []; grid.set(key, bucket); }
      bucket.push({ x: point.x, y: point.y, owner: snake.id, index: i });
    }
  }
  return grid;
}

// Personality changes risk tolerance and steering rhythm, so rivals do not move in sync.
export function chooseAI(s: Snake, foods: { x: number; y: number }[], threats: ThreatGrid, now: number) {
  if (now < s.thinkAt) return;
  const h = s.points[0];
  const cautious = s.personality % 4 === 0;
  const hunter = s.personality % 5 === 1;
  const wanderer = s.personality % 6 === 2;
  s.thinkAt = now + 90 + (s.personality % 4) * 22 + Math.random() * 45;

  let foodAngle = s.angle, foodValue = -Infinity;
  const stride = Math.max(1, Math.floor(foods.length / 70));
  for (let i = s.personality % stride; i < foods.length; i += stride) {
    const f = foods[i], dx = f.x - h.x, dy = f.y - h.y;
    if (Math.abs(dx) > 480 || Math.abs(dy) > 480) continue;
    const distance = Math.hypot(dx, dy);
    if (distance > 480 || distance < 4) continue;
    const direction = Math.atan2(dy, dx);
    const value = 480 - distance - Math.abs(angleDiff(s.angle, direction)) * 85 + (wanderer ? Math.sin(i + s.personality) * 25 : 0);
    if (value > foodValue) { foodValue = value; foodAngle = direction; }
  }

  let bestAngle = s.angle, bestScore = -Infinity;
  for (let j = -5; j <= 5; j++) {
    const candidate = s.angle + j * .24;
    const dx = Math.cos(candidate), dy = Math.sin(candidate);
    let score = Math.cos(angleDiff(candidate, foodAngle)) * (hunter ? 110 : 90) - Math.abs(j) * (cautious ? 8 : 5);
    for (const distance of [65, 130, 220]) {
      const x = h.x + dx * distance, y = h.y + dy * distance;
      const wall = Math.min(x, y, WORLD.width - x, WORLD.height - y);
      if (wall < 75) score -= (75 - wall) * (distance < 130 ? 9 : 5);
      const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
      for (let gy = cy - 1; gy <= cy + 1; gy++) for (let gx = cx - 1; gx <= cx + 1; gx++) {
        const bucket = threats.get(gx + gy * GRID_WIDTH);
        if (!bucket) continue;
        for (const point of bucket) {
          if (point.owner === s.id && point.index < 10) continue;
          const px = point.x - x, py = point.y - y;
          if (Math.abs(px) >= 42 || Math.abs(py) >= 42) continue;
          const d2 = px * px + py * py;
          if (d2 < 42 * 42) {
            if (point.index === 0 && point.owner !== s.id) score -= 120;
            else score -= (42 - Math.sqrt(d2)) * (cautious ? 5 : 3);
          }
        }
      }
    }
    score += Math.sin(now / 650 + s.personality * 1.8 + j) * (wanderer ? 13 : 4);
    if (score > bestScore) { bestScore = score; bestAngle = candidate; }
  }
  s.desiredAngle = bestAngle;
}

