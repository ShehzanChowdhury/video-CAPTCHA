const SHAPES = ['triangle', 'square', 'circle'];
const TINTS = ['red', 'green', 'blue'];

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function shuffle(array) {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

export function createChallenge({ gridSize = 4 } = {}) {
  const totalSectors = gridSize * gridSize;
  const sectorIds = Array.from({ length: totalSectors }, (_, idx) => idx);
  const halfCount = Math.max(1, Math.floor(totalSectors / 2));
  const watermarkedSet = new Set(shuffle(sectorIds).slice(0, halfCount));

  const sectors = sectorIds.map((id) => {
    const hasWatermark = watermarkedSet.has(id);
    const shape = hasWatermark ? SHAPES[getRandomInt(SHAPES.length)] : null;
    const tint = hasWatermark ? TINTS[getRandomInt(TINTS.length)] : null;
    return {
      id,
      row: Math.floor(id / gridSize),
      column: id % gridSize,
      hasWatermark,
      shape,
      tint,
    };
  });

  const combos = sectors
    .filter((s) => s.hasWatermark)
    .map((s) => `${s.shape}-${s.tint}`);

  const uniqueCombos = Array.from(new Set(combos));
  let targetCombo =
    uniqueCombos.length > 0
      ? uniqueCombos[getRandomInt(uniqueCombos.length)]
      : `${SHAPES[getRandomInt(SHAPES.length)]}-${TINTS[getRandomInt(TINTS.length)]}`;

  let [targetShape, targetTint] = targetCombo.split('-');

  let correctSectorIds = sectors
    .filter((s) => s.shape === targetShape && s.tint === targetTint)
    .map((s) => s.id);

  if (correctSectorIds.length === 0) {
    const fallback = sectors.find((s) => s.hasWatermark);
    if (fallback) {
      targetShape = fallback.shape;
      targetTint = fallback.tint;
      correctSectorIds = [fallback.id];
    }
  }

  return {
    gridSize,
    sectors,
    targetShape,
    targetTint,
    correctSectorIds,
  };
}

