import type { CakeView, ShapeKey } from '../assets/constructorAssets';
import colorLayerSvg from '../../../../color/color_layer_svg.json';

type SvgEntry = {
  viewBox_all?: string;
  viewBox_cut?: string;
  viewBox_front?: string;
  viewBox_top?: string;
  cut?: string;
  front?: string;
  top?: string;
};

const data = colorLayerSvg as Record<string, SvgEntry>;

function viewBoxFor(entry: SvgEntry, view: CakeView): string | null {
  if (entry.viewBox_all) return entry.viewBox_all;
  if (view === 'cut') return entry.viewBox_cut ?? null;
  if (view === 'front') return entry.viewBox_front ?? null;
  return entry.viewBox_top ?? null;
}

function pathFor(entry: SvgEntry, view: CakeView): string | null {
  if (view === 'cut') return entry.cut ?? null;
  if (view === 'front') return entry.front ?? null;
  return entry.top ?? null;
}

export type ColorLayerSvgSpec = {
  viewBox: string;
  d: string;
};

/** Полный прямоугольник `viewBox` (`minX minY width height`). */
export function parseViewBoxRect(viewBox: string): { minX: number; minY: number; w: number; h: number } {
  const parts = viewBox
    .trim()
    .split(/[\s,]+/)
    .map((x) => Number(x))
    .filter((n) => !Number.isNaN(n));
  if (parts.length >= 4) {
    const minX = parts[0]!;
    const minY = parts[1]!;
    const w = parts[2]!;
    const h = parts[3]!;
    return {
      minX,
      minY,
      w: w > 0 ? w : 1030,
      h: h > 0 ? h : 1190,
    };
  }
  return { minX: 0, minY: 0, w: 1030, h: 1190 };
}

/** Размеры артборда из `viewBox` (например `0 0 1030 1190` → 1030×1190). */
export function parseViewBoxDimensions(viewBox: string): { w: number; h: number } {
  const { w, h } = parseViewBoxRect(viewBox);
  return { w, h };
}

/** То же соотношение сторон, что у SVG-слоя — чтобы PNG и цвет масштабировались одинаково. */
export function getArtboardSize(shape: ShapeKey, view: CakeView): { w: number; h: number } {
  const spec = getColorLayerSvgSpec(shape, view);
  if (spec) return parseViewBoxDimensions(spec.viewBox);
  return { w: 1030, h: 1190 };
}

/** SVG mask paths for the frosting color layer (per shape / camera). */
export function getColorLayerSvgSpec(shape: ShapeKey, view: CakeView): ColorLayerSvgSpec | null {
  const entry = data[shape];
  if (!entry) return null;
  const viewBox = viewBoxFor(entry, view);
  const d = pathFor(entry, view);
  if (!viewBox || !d) return null;
  return { viewBox, d };
}
