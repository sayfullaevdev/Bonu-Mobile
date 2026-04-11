import React, { memo, useMemo } from 'react';
import { Image, Platform, StyleSheet, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import { getCakeLayerSources, getColorLayerTextureSource, type CakeView, type FlavorKey, type ShapeKey } from '../assets/constructorAssets';
import { getArtboardSize, getColorLayerSvgSpec } from '../color/colorLayerSvgSpec';
import { CakeColorSvgLayer } from './CakeColorSvgLayer';
import { tokens } from '@shared/ui';

const STAGE_MAX_H = 250;

type Props = {
  /** Primitives avoid re-rendering when unrelated selection groups change. */
  shape: ShapeKey;
  flavor?: FlavorKey;
  showColorLayer: boolean;
  view?: CakeView;
  colorHex?: string;
  dots?: { count: number; activeIndex: number };
  contentStyle?: StyleProp<ViewStyle>;
};

function CakePreviewInner({ shape, flavor, showColorLayer, view = 'front', colorHex, dots, contentStyle }: Props) {
  const { width: windowWidth } = useWindowDimensions();

  const layerTransform = useMemo(() => {
    switch (view) {
      case 'top':
        return [{ translateY: -10 }, { scale: 1 }] as const;
      case 'cut':
        return [{ translateY: -10 }, { scale: 1 }] as const;
      case 'front':
      default:
        // Как в референсе: весь торт + блюдо в кадре, без лишнего зума (PNG уже в ¾).
        return [{ translateY: -6 }, { scale: 1 }] as const;
    }
  }, [view]);

  const layers = useMemo(() => getCakeLayerSources({ shape, view, flavor }), [flavor, shape, view]);

  const colorSvg = useMemo(() => {
    if (!showColorLayer || !colorHex) return null;
    return getColorLayerSvgSpec(shape, view);
  }, [colorHex, shape, showColorLayer, view]);

  const colorTextureSource = useMemo(() => getColorLayerTextureSource(shape, view), [shape, view]);

  /** Тот же аспект, что у SVG viewBox — общий «холст» для PNG и цвета. */
  const innerSize = useMemo(() => {
    const { w: vbW, h: vbH } = getArtboardSize(shape, view);
    const ar = vbW / vbH;
    const maxW = Math.max(100, windowWidth - 32);
    let h = STAGE_MAX_H;
    let w = h * ar;
    if (w > maxW) {
      w = maxW;
      h = w / ar;
    }
    return { width: w, height: h };
  }, [shape, view, windowWidth]);

  return (
    <View style={[styles.wrap, contentStyle]} accessibilityLabel="Cake preview">
      <View style={styles.stage} collapsable={false}>
        <View style={[styles.inner, innerSize, { transform: [...layerTransform] }]}>
          {layers.map((src, idx) => (
            <Image
              key={`layer-${idx}`}
              source={src}
              style={styles.layer}
              resizeMode="contain"
              fadeDuration={Platform.OS === 'android' ? 0 : undefined}
            />
          ))}
          {colorSvg ? (
            <CakeColorSvgLayer
              viewBox={colorSvg.viewBox}
              d={colorSvg.d}
              colorHex={colorHex!}
              cakeView={view}
              width={innerSize.width}
              height={innerSize.height}
              textureSource={colorTextureSource}
            />
          ) : null}
        </View>
      </View>
      {dots ? (
        <View style={styles.dots} accessibilityLabel="Preview pager">
          {Array.from({ length: dots.count }).map((_, i) => (
            <View key={i} style={[styles.dot, i === dots.activeIndex && styles.dotActive]} />
          ))}
        </View>
      ) : null}
    </View>
  );
}

function propsEqual(prev: Props, next: Props) {
  return (
    prev.shape === next.shape &&
    prev.flavor === next.flavor &&
    prev.showColorLayer === next.showColorLayer &&
    prev.view === next.view &&
    prev.colorHex === next.colorHex &&
    prev.dots?.count === next.dots?.count &&
    prev.dots?.activeIndex === next.dots?.activeIndex
  );
}

export const CakePreview = memo(CakePreviewInner, propsEqual);

const styles = StyleSheet.create({
  wrap: {
    paddingTop: tokens.space[1],
  },
  stage: {
    height: STAGE_MAX_H,
    backgroundColor: tokens.colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  inner: {
    position: 'relative',
  },
  layer: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
  },
  dots: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 8,
    paddingLeft: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(53, 46, 87, 0.22)',
  },
  dotActive: {
    backgroundColor: tokens.colors.accent,
  },
});
