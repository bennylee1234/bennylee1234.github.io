import { WORLD, type Snake } from './config';

export const angleDiff = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

// Score possible turns against nearby walls, bodies and food. Personality
// changes risk tolerance and steering rhythm, so rivals do not move in sync.
export function chooseAI(s: Snake, snakes: Snake[], foods: { x: number; y: number }[], now: number) {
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
    const distance = Math.hypot(dx, dy);
    if (distance > 480 || distance < 4) continue;
    const direction = Math.atan2(dy, dx);
    const value = 480 - distance - Math.abs(angleDiff(s.angle, direction)) * 85 + (wanderer ? Math.sin(i + s.personality) * 25 : 0);
    if (value > foodValue) { foodValue = value; foodAngle = direction; }
  }

  // Most rivals are too far away to influence any turn scored below.
  const nearby = snakes.filter(other => {
    if (!other.alive) return false;
    for (let k = 0; k < other.points.length; k += 4) {
      const p = other.points[k];
      if (Math.abs(p.x - h.x) < 440 && Math.abs(p.y - h.y) < 440) return true;
    }
    return false;
  });

  let bestAngle = s.angle, bestScore = -Infinity;
  for (let j = -5; j <= 5; j++) {
    const candidate = s.angle + j * .24;
    const dx = Math.cos(candidate), dy = Math.sin(candidate);
    let score = Math.cos(angleDiff(candidate, foodAngle)) * (hunter ? 110 : 90) - Math.abs(j) * (cautious ? 8 : 5);
    for (const distance of [65, 130, 220]) {
      const x = h.x + dx * distance, y = h.y + dy * distance;
      const wall = Math.min(x, y, WORLD.width - x, WORLD.height - y);
      if (wall < 75) score -= (75 - wall) * (distance < 130 ? 9 : 5);
      for (const other of nearby) {
        const oh = other.points[0];
        for (let k = other === s ? 10 : 2; k < other.points.length; k += 4) {
          const p = other.points[k];
          if (Math.abs(p.x - x) > 42 || Math.abs(p.y - y) > 42) continue;
          const d = Math.hypot(p.x - x, p.y - y);
          if (d < 42) score -= (42 - d) * (cautious ? 5 : 3);
        }
        if (other !== s && Math.hypot(oh.x - x, oh.y - y) < 42) score -= 120;
      }
    }
    score += Math.sin(now / 650 + s.personality * 1.8 + j) * (wanderer ? 13 : 4);
    if (score > bestScore) { bestScore = score; bestAngle = candidate; }
  }
  s.desiredAngle = bestAngle;
}

export function aimAI(_s: Snake) { /* Steering is selected in chooseAI. */ }

