import React, { useId, useMemo } from 'react';
import { Image, Platform, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient,
  Mask,
  Path,
  Pattern,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import type { CakeView } from '../assets/constructorAssets';
import { parseViewBoxRect } from '../color/colorLayerSvgSpec';

type Props = {
  viewBox: string;
  /** Путь из `color_layer_svg.json` — геометрия заливки цвета (как на вебе). */
  d: string;
  colorHex: string;
  cakeView: CakeView;
  width: number;
  height: number;
  /**
   * Растр `color_layer/<view>.png`: как в Sharp — сначала текстура `over`, затем SVG с `multiply`.
   * Без файла остаётся процедурный слой (градиент + зерно).
   */
  textureSource?: ImageSourcePropType;
};

function absFill(width: number, height: number) {
  return {
    position: 'absolute' as const,
    left: 0,
    top: 0,
    width,
    height,
  };
}

/**
 * Веб-пайплайн: base → flavor → color_layer PNG (over) → SVG path fill + multiply.
 */
function CakeColorMultiplyFromTexture(
  props: Props & { textureSource: NonNullable<Props['textureSource']> },
) {
  const { viewBox, d, colorHex, textureSource, width, height } = props;
  const hex = useMemo(() => (colorHex.startsWith('#') ? colorHex : `#${colorHex}`), [colorHex]);

  return (
    <View style={[absFill(width, height)]} pointerEvents="none" collapsable={false}>
      <Image
        source={textureSource}
        style={absFill(width, height)}
        resizeMode="contain"
        fadeDuration={Platform.OS === 'android' ? 0 : undefined}
      />
      <View style={[absFill(width, height), styles.multiply]} collapsable={false}>
        <Svg width={width} height={height} viewBox={viewBox} preserveAspectRatio="xMidYMid meet">
          <Path d={d} fill={hex} fillRule="evenodd" />
        </Svg>
      </View>
    </View>
  );
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace('#', '').trim();
  if (h.length === 3) {
    const ch0 = h.charAt(0);
    const ch1 = h.charAt(1);
    const ch2 = h.charAt(2);
    return {
      r: parseInt(ch0 + ch0, 16),
      g: parseInt(ch1 + ch1, 16),
      b: parseInt(ch2 + ch2, 16),
    };
  }
  if (h.length === 6) {
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
  }
  return { r: 180, g: 170, b: 200 };
}

function rgbToHex(r: number, g: number, b: number) {
  const x = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${x(r)}${x(g)}${x(b)}`;
}

function mixHex(a: string, b: string, t: number) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgbToHex(A.r + (B.r - A.r) * t, A.g + (B.g - A.g) * t, A.b + (B.b - A.b) * t);
}

function buildStops(base: string) {
  const { r, g, b } = hexToRgb(base);
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const lift = lum < 0.28 ? 1.1 : lum > 0.88 ? 0.9 : 1;
  const shade = rgbToHex(r * 0.45, g * 0.45, b * 0.45);
  const hi = mixHex('#fffef5', base, 0.42 * lift);
  const mid = base;
  const lo = mixHex(base, shade, 0.5);
  const edge = mixHex(lo, shade, 0.35);
  return { hi, mid, lo, edge, lum };
}

function grainTones(mid: string, edge: string) {
  const grainDark = mixHex(edge, '#120c18', 0.62);
  const grainMid = mixHex(mid, '#1a1422', 0.35);
  const grainLight = mixHex('#fffefb', mid, 0.55);
  return { grainDark, grainMid, grainLight };
}

function FrostingTexturePatterns(props: {
  fineId: string;
  coarseId: string;
  swirlId: string;
  grainDark: string;
  grainMid: string;
  grainLight: string;
  cakeView: CakeView;
}) {
  const { fineId, coarseId, swirlId, grainDark, grainMid, grainLight, cakeView } = props;
  const rot = cakeView === 'top' ? 'rotate(6 11 11)' : cakeView === 'cut' ? 'rotate(-14 11 11)' : 'rotate(10 11 11)';
  const rotCoarse = cakeView === 'top' ? 'rotate(-4 28 28)' : 'rotate(-8 28 28)';

  return (
    <>
      <Pattern id={fineId} patternUnits="userSpaceOnUse" x={0} y={0} width={22} height={22} patternTransform={rot}>
        <Rect x={0} y={0} width={22} height={22} fill="none" />
        <Path d="M0 4 L22 1.5" stroke={grainDark} strokeWidth={0.52} strokeOpacity={0.22} />
        <Path d="M-1 12 L23 9" stroke={grainMid} strokeWidth={0.44} strokeOpacity={0.17} />
        <Path d="M2 20 L20 1" stroke={grainLight} strokeWidth={0.38} strokeOpacity={0.26} />
        <Path d="M14 22 L22 8" stroke={grainDark} strokeWidth={0.36} strokeOpacity={0.15} />
        <Circle cx={5.5} cy={8.5} r={0.75} fill={grainDark} opacity={0.16} />
        <Circle cx={14} cy={5.5} r={0.52} fill={grainDark} opacity={0.13} />
        <Circle cx={16.5} cy={15.5} r={0.62} fill={grainLight} opacity={0.3} />
        <Circle cx={8} cy={17.5} r={0.46} fill={grainMid} opacity={0.14} />
        <Circle cx={11} cy={11} r={0.38} fill={grainDark} opacity={0.11} />
      </Pattern>
      <Pattern id={coarseId} patternUnits="userSpaceOnUse" x={0} y={0} width={56} height={56} patternTransform={rotCoarse}>
        <Rect x={0} y={0} width={56} height={56} fill="none" />
        <Circle cx={11} cy={13} r={1.75} fill={grainDark} opacity={0.1} />
        <Circle cx={37} cy={21} r={2.25} fill={grainDark} opacity={0.085} />
        <Circle cx={27} cy={39} r={1.55} fill={grainMid} opacity={0.095} />
        <Circle cx={45} cy={45} r={1.95} fill={grainLight} opacity={0.17} />
        <Circle cx={7} cy={43} r={1.2} fill={grainDark} opacity={0.09} />
        <Circle cx={30} cy={10} r={1.4} fill={grainLight} opacity={0.13} />
        <Path d="M0 27 L56 25.5" stroke={grainDark} strokeWidth={0.62} strokeOpacity={0.11} />
        <Path d="M4 52 L48 6" stroke={grainMid} strokeWidth={0.48} strokeOpacity={0.08} />
      </Pattern>
      <Pattern id={swirlId} patternUnits="userSpaceOnUse" x={0} y={0} width={72} height={72}>
        <Rect x={0} y={0} width={72} height={72} fill="none" />
        <Path
          d="M8 58 Q 36 8 64 52"
          stroke={grainLight}
          strokeWidth={1.25}
          strokeOpacity={0.12}
          fill="none"
        />
        <Path
          d="M0 40 Q 28 18 52 62"
          stroke={grainDark}
          strokeWidth={1.05}
          strokeOpacity={0.095}
          fill="none"
        />
        <Path
          d="M18 0 Q 44 36 70 22"
          stroke={grainMid}
          strokeWidth={0.9}
          strokeOpacity={0.085}
          fill="none"
        />
      </Pattern>
    </>
  );
}

/** Процедурный слой, если нет `color_layer/*.png` в ассетах. */
function CakeColorProceduralSvgLayer({ viewBox, d, colorHex, cakeView, width, height }: Props) {
  const reactId = useId().replace(/:/g, '');
  const maskId = `m-${reactId}`;
  const bodyId = `b-${reactId}`;
  const specId = `s-${reactId}`;
  const rimId = `r-${reactId}`;
  const finePat = `gf-${reactId}`;
  const coarsePat = `gc-${reactId}`;
  const swirlPat = `sw-${reactId}`;

  const { minX, minY, w, h } = useMemo(() => parseViewBoxRect(viewBox), [viewBox]);
  const palette = useMemo(() => buildStops(colorHex.startsWith('#') ? colorHex : `#${colorHex}`), [colorHex]);
  const { hi, mid, lo, edge, lum } = palette;
  const { grainDark, grainMid, grainLight } = useMemo(() => grainTones(mid, edge), [edge, mid]);
  const specPeak = lum > 0.85 ? 0.42 : 0.62;
  const mlen = Math.max(w, h);
  const grainStrength = lum > 0.9 ? 0.78 : lum < 0.18 ? 0.82 : 1;

  const bodyLinear =
    cakeView === 'front' ? (
      <LinearGradient id={bodyId} gradientUnits="userSpaceOnUse" {...linearCoords(cakeView, minX, minY, w, h)}>
        <Stop offset="0%" stopColor={mixHex(mid, hi, 0.5)} />
        <Stop offset="30%" stopColor={mid} />
        <Stop offset="70%" stopColor={mid} />
        <Stop offset="100%" stopColor={mixHex(mid, edge, 0.42)} />
      </LinearGradient>
    ) : (
      <LinearGradient id={bodyId} gradientUnits="userSpaceOnUse" {...linearCoords(cakeView, minX, minY, w, h)}>
        <Stop offset="0%" stopColor={hi} />
        <Stop offset="22%" stopColor={mixHex(hi, mid, 0.45)} />
        <Stop offset="48%" stopColor={mid} />
        <Stop offset="78%" stopColor={lo} />
        <Stop offset="100%" stopColor={edge} />
      </LinearGradient>
    );

  const bodyRadial = (
    <RadialGradient
      id={bodyId}
      gradientUnits="userSpaceOnUse"
      cx={minX + w * 0.48}
      cy={minY + h * 0.44}
      rx={w * 0.52}
      ry={h * 0.48}
      fx={minX + w * 0.42}
      fy={minY + h * 0.38}
    >
      <Stop offset="0%" stopColor={mixHex('#ffffff', mid, 0.35)} />
      <Stop offset="45%" stopColor={mid} />
      <Stop offset="82%" stopColor={lo} />
      <Stop offset="100%" stopColor={edge} />
    </RadialGradient>
  );

  const spec = (
    <RadialGradient
      id={specId}
      gradientUnits="userSpaceOnUse"
      {...specCoords(cakeView, minX, minY, w, h, mlen)}
    >
      <Stop offset="0%" stopColor="#ffffff" stopOpacity={specPeak} />
      <Stop offset="45%" stopColor="#ffffff" stopOpacity={0.14} />
      <Stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
    </RadialGradient>
  );

  const rim = (
    <RadialGradient
      id={rimId}
      gradientUnits="userSpaceOnUse"
      cx={minX + w * 0.5}
      cy={minY + h * 0.9}
      rx={w * 0.58}
      ry={h * 0.48}
    >
      <Stop offset="0%" stopColor={edge} stopOpacity={0} />
      <Stop offset="45%" stopColor={edge} stopOpacity={lum > 0.75 ? 0.12 : 0.22} />
      <Stop offset="100%" stopColor={edge} stopOpacity={lum > 0.75 ? 0.22 : 0.38} />
    </RadialGradient>
  );

  const useTopBody = cakeView === 'top';
  const fineOp = (cakeView === 'front' ? 0.58 : 0.72) * grainStrength;
  const coarseOp = (cakeView === 'front' ? 0.48 : 0.6) * grainStrength;
  const swirlOp = (cakeView === 'front' ? 0.42 : 0.52) * grainStrength;

  return (
    <View style={{ position: 'absolute', left: 0, top: 0, width, height }} pointerEvents="none">
      <Svg width={width} height={height} viewBox={viewBox} preserveAspectRatio="xMidYMid meet">
        <Defs>
          <Mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
            x={minX}
            y={minY}
            width={w}
            height={h}
          >
            <Path d={d} fill="#ffffff" fillRule="evenodd" />
          </Mask>
          {useTopBody ? bodyRadial : bodyLinear}
          {spec}
          {cakeView !== 'top' ? rim : null}
          <FrostingTexturePatterns
            fineId={finePat}
            coarseId={coarsePat}
            swirlId={swirlPat}
            grainDark={grainDark}
            grainMid={grainMid}
            grainLight={grainLight}
            cakeView={cakeView}
          />
        </Defs>
        <G mask={`url(#${maskId})`}>
          <Rect x={minX} y={minY} width={w} height={h} fill={`url(#${bodyId})`} />
          <Rect x={minX} y={minY} width={w} height={h} fill={`url(#${finePat})`} opacity={fineOp} />
          <Rect x={minX} y={minY} width={w} height={h} fill={`url(#${coarsePat})`} opacity={coarseOp} />
          <Rect x={minX} y={minY} width={w} height={h} fill={`url(#${swirlPat})`} opacity={swirlOp} />
          <Rect x={minX} y={minY} width={w} height={h} fill={`url(#${specId})`} opacity={cakeView === 'front' ? 0.38 : 0.95} />
          {cakeView !== 'top' ? (
            <Rect x={minX} y={minY} width={w} height={h} fill={`url(#${rimId})`} opacity={cakeView === 'front' ? 0.45 : 0.9} />
          ) : null}
        </G>
      </Svg>
    </View>
  );
}

export function CakeColorSvgLayer(props: Props) {
  if (props.textureSource != null) {
    return <CakeColorMultiplyFromTexture {...props} textureSource={props.textureSource} />;
  }
  return <CakeColorProceduralSvgLayer {...props} />;
}

function linearCoords(view: CakeView, minX: number, minY: number, w: number, h: number) {
  switch (view) {
    case 'cut':
      return {
        x1: minX + w * 0.06,
        y1: minY + h * 0.05,
        x2: minX + w * 0.58,
        y2: minY + h * 0.94,
      };
    case 'top':
      return {
        x1: minX + w * 0.2,
        y1: minY + h * 0.15,
        x2: minX + w * 0.82,
        y2: minY + h * 0.88,
      };
    default:
      return {
        x1: minX + w * 0.07,
        y1: minY + h * 0.05,
        x2: minX + w * 0.93,
        y2: minY + h * 0.86,
      };
  }
}

function specCoords(view: CakeView, minX: number, minY: number, w: number, h: number, mlen: number) {
  switch (view) {
    case 'cut':
      return {
        cx: minX + w * 0.26,
        cy: minY + h * 0.2,
        r: mlen * 0.38,
        fx: minX + w * 0.2,
        fy: minY + h * 0.14,
      };
    case 'top':
      return {
        cx: minX + w * 0.44,
        cy: minY + h * 0.36,
        r: mlen * 0.34,
        fx: minX + w * 0.38,
        fy: minY + h * 0.3,
      };
    default:
      return {
        cx: minX + w * 0.3,
        cy: minY + h * 0.2,
        r: mlen * 0.44,
        fx: minX + w * 0.2,
        fy: minY + h * 0.12,
      };
  }
}

const styles = StyleSheet.create({
  multiply: {
    mixBlendMode: 'multiply',
  },
});
