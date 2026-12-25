// Selection changes emphasis, never a logo's foreground/background ordering.
export function planetLayer(depth: number) {
  return depth < 0 ? 100 + Math.round(Math.max(-2, depth) * 40 + 80) : 400 + Math.round(Math.min(2, depth) * 40);
}

export type LabelPlacement = { index: number; x: number; y: number; scale: number; depth: number; active: boolean; name: string };
type Rect = { left: number; right: number; top: number; bottom: number };
const intersects = (a: Rect, b: Rect) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

/** Bounded screen-space separation; orbit phase, perspective and depth stay intact. */
export function spacePlanets(items: LabelPlacement[], width: number, height: number) {
  const placed = items.map(item => ({ ...item }));
  const icon = width < 420 ? 24 : 36, limit = Math.min(48, width * 0.1);
  const constrain = (item: LabelPlacement, index: number) => {
    const dx = item.x - items[index].x, dy = item.y - items[index].y;
    const distance = Math.hypot(dx, dy), amount = distance > limit ? limit / distance : 1;
    const margin = icon * item.scale / 2 + 8;
    item.x = Math.max(margin, Math.min(width - margin, items[index].x + dx * amount));
    item.y = Math.max(margin, Math.min(height - margin - 22, items[index].y + dy * amount));
  };
  placed.forEach(constrain);
  for (let pass = 0; pass < 4; pass++) {
    for (let a = 0; a < placed.length; a++) for (let b = a + 1; b < placed.length; b++) {
      const first = placed[a], second = placed[b];
      let dx = second.x - first.x, dy = second.y - first.y;
      let distance = Math.hypot(dx, dy);
      const minimum = icon * (first.scale + second.scale) / 2 + (width < 420 ? 9 : 13);
      if (distance >= minimum) continue;
      if (distance < 0.01) { dx = Math.cos((first.index + second.index) * 2.399); dy = Math.sin((first.index + second.index) * 2.399); distance = 1; }
      const push = (minimum - distance) * 0.75 / distance;
      const weight = first.active ? 0.15 : second.active ? 0.85 : 0.5;
      first.x -= dx * push * weight; first.y -= dy * push * weight;
      second.x += dx * push * (1 - weight); second.y += dy * push * (1 - weight);
      constrain(first, a); constrain(second, b);
    }
  }
  return placed;
}

/** Labels sit below icon-centered buttons; active labels get first choice of space. */
export function visibleLabels(items: LabelPlacement[], width: number, height?: number) {
  const small = width < 420, iconSize = small ? 24 : 36;
  const occupied: Rect[] = [];
  const icons = items.map(item => ({ index: item.index, left: item.x - iconSize * item.scale / 2,
    right: item.x + iconSize * item.scale / 2, top: item.y - iconSize * item.scale / 2,
    bottom: item.y + iconSize * item.scale / 2 }));
  const result = new Set<number>();
  for (const item of [...items].sort((a, b) => Number(b.active) - Number(a.active) || b.depth - a.depth)) {
    const half = item.name.length * (small ? 5.4 : 6.6) * item.scale / 2;
    const rect = { left: item.x - half - 3, right: item.x + half + 3,
      top: item.y + (iconSize / 2 + 10) * item.scale, bottom: item.y + (iconSize / 2 + 24) * item.scale };
    if (rect.left >= 0 && rect.right <= width && (height === undefined || rect.bottom <= height) && !occupied.some(other => intersects(rect, other)) && !icons.some(other => other.index !== item.index && intersects(rect, other))) {
      result.add(item.index); occupied.push(rect);
    }
  }
  return result;
}
