// Use round totals, so spending cannot restore a building. Logarithmic progress
// keeps the first dark windows visible long before the first planetary base.
export function district(total, target) {
  const progress = Math.min(1, Math.log1p(total) / Math.log1p(target));
  const percent = t => Math.max(0, Math.min(100, Math.round(100 * t))) / 100;
  return {
    damage: [percent(progress * 1.28), percent(progress * 1.09 - .08), percent(progress * 1.13 - .03)],
    people: Math.max(0, Math.round(18 - 21 * progress))
  };
}

// One world pixel is shared by scenery, pedestrian paths and the button.
// Tall screens reveal more sky and forest without stretching the buildings.
export function camera(width, height, controlsTop = height) {
  const scale = Math.min(width / 390, height / (height < 500 ? 405 : 472));
  const w = Math.round(width / scale);
  const h = Math.round(height / scale);
  const button = w <= 500 || height < 500 ? 156 : 136;
  const center = 170;
  const ideal = Math.round(h < 450 ? 109 : 172 + (h - 472) * .58);
  // Reserve the actual controls (including the phone's safe area) and
  // 18 CSS pixels for the combo meter and a gap below it.
  const halfHeight = (button * width / w) * 48 / 136;
  const limit = Math.floor((controlsTop - 18 - halfHeight) * h / height) - center;
  return {w, h, horizon: Math.max(46, Math.min(ideal, limit)), center, button};
}
