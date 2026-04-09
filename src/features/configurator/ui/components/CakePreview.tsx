import React, { memo, useMemo } from 'react';
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import type { Selection } from '../../model/types';
import { getCakeLayerSources, type CakeView, type FlavorKey, type ShapeKey } from '../assets/constructorAssets';
import { tokens } from '@shared/ui';

type Props = {
  selection: Selection;
  view?: CakeView;
  colorHex?: string;
  dots?: { count: number; activeIndex: number };
  contentStyle?: StyleProp<ViewStyle>;
};

function pickSingle(selection: Selection, groupId: string) {
  const v = selection[groupId];
  return v && v.length > 0 ? v[0] : undefined;
}

function CakePreviewInner({ selection, view = 'front', colorHex, dots, contentStyle }: Props) {
  const shape = (pickSingle(selection, 'shape') as ShapeKey | undefined) ?? 'small_standard';
  const flavor = pickSingle(selection, 'flavor') as FlavorKey | undefined;
  const showColorLayer = !!pickSingle(selection, 'color');

  const layerTransform = useMemo(() => {
    // Second view (top) needs to sit a bit lower
    switch (view) {
      case 'top':
        return [{ translateY: -10 }, { scale: 1 }] as const;
      case 'cut':
        return [{ translateY: -10}, { scale: 1 }] as const;
      case 'front':
      default:
        return [{ translateY: -20 }, { scale: 1.1 }] as const;
    }
  }, [view]);

  const layers = useMemo(
    () =>
      getCakeLayerSources({
        shape,
        view,
        flavor,
        showColorLayer,
      }),
    [flavor, shape, showColorLayer, view],
  );

  return (
    <View style={[styles.wrap, contentStyle]} accessibilityLabel="Cake preview">
      <View style={styles.stage}>
        {layers.map((src, idx) => {
          const isColorLayer = showColorLayer && idx === 1; // base, color, flavor
          return (
            <Image
              key={idx}
              source={src}
              style={[styles.layer, { transform: layerTransform }, isColorLayer && colorHex ? { tintColor: colorHex } : null]}
              resizeMode="contain"
            />
          );
        })}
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

export const CakePreview = memo(CakePreviewInner);

const styles = StyleSheet.create({
  wrap: {
    paddingTop: tokens.space[1],
  },
  stage: {
    height: 250,
    backgroundColor: tokens.colors.bg,
    alignItems: 'center',
    justifyContent: 'flex-start',
    overflow: 'hidden',
  },
  layer: {
    position: 'absolute',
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

