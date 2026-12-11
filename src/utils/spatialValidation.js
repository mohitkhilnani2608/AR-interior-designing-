import { FURNITURE_CATALOG } from '../data/furniture';

const catalogMap = new Map(FURNITURE_CATALOG.map((item) => [item.id, item]));

export function getFurnitureById(furnitureId) {
  return catalogMap.get(furnitureId) || null;
}

/**
 * Computes axis-aligned 2D floor footprint half-extents for a placed item
 * taking Y-axis rotation and uniform scale into account.
 */
export function getFootprintExtents(item) {
  const sku = getFurnitureById(item.furnitureId);
  if (!sku) return { halfW: 0.4, halfD: 0.4, height: 0.8 };

  const scale = item.scale || 1;
  const w = sku.dimensions.width * scale;
  const d = sku.dimensions.depth * scale;
  const angle = Math.abs(item.rotationY || 0);
  const cos = Math.abs(Math.cos(angle));
  const sin = Math.abs(Math.sin(angle));

  return {
    halfW: (w * cos + d * sin) / 2,
    halfD: (w * sin + d * cos) / 2,
    height: sku.dimensions.height * scale,
  };
}

/**
 * Clamps item [x, y, z] inside the room walls with a subtle 4 cm clearance buffer.
 */
export function clampToRoomBounds(position, item, room) {
  const { halfW, halfD } = getFootprintExtents(item);
  const margin = 0.04;
  const maxX = Math.max(0.2, room.width / 2 - halfW - margin);
  const maxZ = Math.max(0.2, room.depth / 2 - halfD - margin);

  const clampedX = Math.min(maxX, Math.max(-maxX, position[0]));
  const clampedZ = Math.min(maxZ, Math.max(-maxZ, position[2]));
  return [Number(clampedX.toFixed(2)), 0, Number(clampedZ.toFixed(2))];
}

/**
 * Evaluates spatial overlaps (excluding floor rugs) and room area occupancy
 * to help users validate ergonomic layout & circulation before procurement.
 */
export function validateRoomLayout(items, room) {
  const issues = [];
  const solids = items.filter((it) => {
    const sku = getFurnitureById(it.furnitureId);
    return sku && sku.modelType !== 'area-rug';
  });

  let occupiedArea = 0;

  for (let i = 0; i < solids.length; i += 1) {
    const a = solids[i];
    const extA = getFootprintExtents(a);
    const skuA = getFurnitureById(a.furnitureId);
    occupiedArea += extA.halfW * 2 * (extA.halfD * 2);

    if (
      Math.abs(a.position[0]) + extA.halfW > room.width / 2 + 0.02 ||
      Math.abs(a.position[2]) + extA.halfD > room.depth / 2 + 0.02
    ) {
      issues.push({
        type: 'bounds',
        itemId: a.instanceId,
        message: `${skuA?.name || 'Item'} extends past room wall boundary.`,
      });
    }

    for (let j = i + 1; j < solids.length; j += 1) {
      const b = solids[j];
      const extB = getFootprintExtents(b);
      const skuB = getFurnitureById(b.furnitureId);
      const overlapX = Math.abs(a.position[0] - b.position[0]) < extA.halfW + extB.halfW - 0.04;
      const overlapZ = Math.abs(a.position[2] - b.position[2]) < extA.halfD + extB.halfD - 0.04;

      if (overlapX && overlapZ) {
        issues.push({
          type: 'collision',
          itemId: a.instanceId,
          otherId: b.instanceId,
          message: `${skuA?.name || 'Item'} overlaps ${skuB?.name || 'another piece'}.`,
        });
      }
    }
  }

  const roomArea = room.width * room.depth;
  const occupancyRatio = roomArea > 0 ? Math.min(1, occupiedArea / roomArea) : 0;

  return {
    issues,
    occupancyPercent: Math.round(occupancyRatio * 100),
    roomArea: Number(roomArea.toFixed(1)),
    isClear: issues.length === 0,
  };
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateShort(isoString) {
  if (!isoString) return 'Recently';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return 'Recently';
  }
}

export function createInstanceId() {
  return `inst_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
