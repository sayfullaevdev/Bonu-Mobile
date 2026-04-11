import React, { memo, useMemo } from 'react';
import { Image, Platform, Pressable, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import type { ConfigChoice } from '../../model/types';
import { Box, Text, tokens } from '@shared/ui';
import { FLAVOR_CARDS, SHAPE_CARDS, type FlavorKey, type ShapeKey } from '../assets/constructorAssets';

function fakePriceUZS(choiceId: string) {
  // Deterministic "fake" price for UI until backend is ready
  let h = 0;
  for (let i = 0; i < choiceId.length; i++) h = (h * 31 + choiceId.charCodeAt(i)) >>> 0;
  const min = 14000;
  const step = 1000;
  const buckets = 12;
  return min + (h % buckets) * step;
}

function formatSpaces(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function getImageFromMetadata(choice: ConfigChoice): ImageSourcePropType | undefined {
  const meta = choice.metadata as Record<string, unknown> | undefined;
  if (!meta) return undefined;

  const imageUrl = typeof meta.imageUrl === 'string' ? meta.imageUrl : undefined;
  if (imageUrl) return { uri: imageUrl };

  const imageKey = typeof meta.imageKey === 'string' ? meta.imageKey : undefined;
  if (!imageKey) return undefined;

  if (imageKey.startsWith('shape:')) {
    const k = imageKey.replace('shape:', '') as ShapeKey;
    return SHAPE_CARDS[k];
  }
  if (imageKey.startsWith('flavor:')) {
    const k = imageKey.replace('flavor:', '') as FlavorKey;
    return FLAVOR_CARDS[k];
  }
  return undefined;
}

type Props = {
  choice: ConfigChoice;
  selected: boolean;
  disabled?: boolean;
  onPress: () => void;
};

function ConstructorOptionCardInner({ choice, selected, disabled, onPress }: Props) {
  const meta = (choice.metadata ?? {}) as Record<string, unknown>;
  const subtitle = typeof meta.subtitle === 'string' ? meta.subtitle : undefined;
  const details = typeof meta.details === 'string' ? meta.details : undefined;
  const badge = typeof meta.badge === 'string' ? meta.badge : undefined;
  const image = useMemo(() => getImageFromMetadata(choice), [choice]);
  const priceUZS = useMemo(() => fakePriceUZS(choice.id), [choice.id]);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: !!disabled }}
      style={({ pressed }) => [
        styles.card,
        Platform.OS === 'android' && styles.cardAndroid,
        selected && (Platform.OS === 'android' ? styles.cardSelectedAndroid : styles.cardSelectedIos),
        disabled && styles.cardDisabled,
        pressed && !disabled && (Platform.OS === 'android' ? styles.cardPressedAndroid : styles.cardPressedIos),
      ]}
    >
      {badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      ) : null}

      <Box style={styles.imageWrap}>
        {image ? (
          <Image source={image} resizeMode="contain" style={styles.image} fadeDuration={Platform.OS === 'android' ? 0 : undefined} />
        ) : null}
      </Box>

      <Box px={4} pb={4} pt={1}>
        <Text style={styles.title} numberOfLines={2}>
          {choice.label}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}
        {details ? <Text style={styles.details}>{details}</Text> : null}

        <Text style={styles.price}>{formatSpaces(priceUZS)} UZS</Text>
      </Box>
    </Pressable>
  );
}

export const ConstructorOptionCard = memo(ConstructorOptionCardInner);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 22,
    backgroundColor: tokens.colors.surface,
    borderWidth: 0,
    overflow: 'hidden',
  },
  /** Reserve border width on Android so selection does not shift layout. */
  cardAndroid: {
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardSelectedIos: {
    backgroundColor: 'rgba(132, 122, 185, 0.08)',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
  cardSelectedAndroid: {
    backgroundColor: 'rgba(132, 122, 185, 0.12)',
    borderWidth: 2,
    borderColor: 'rgba(132, 122, 185, 0.55)',
  },
  cardPressedIos: { transform: [{ scale: 0.994 }], opacity: 0.96 },
  cardPressedAndroid: { opacity: 0.92 },
  cardDisabled: { opacity: 0.5 },
  badge: {
    position: 'absolute',
    left: 14,
    top: 12,
    backgroundColor: '#F3EAFE',
    borderColor: '#DACAF7',
    borderWidth: 1,
    borderRadius: tokens.radius.pill,
    paddingVertical: 5,
    paddingHorizontal: 9,
    zIndex: 2,
  },
  badgeText: {
    color: tokens.colors.text,
    fontSize: 10,
    fontFamily: 'Roboto_700Bold',
  },
  imageWrap: {
    height: 74,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  image: {
    width: '84%',
    height: '84%',
  },
  title: {
    fontFamily: 'Roboto_700Bold',
    color: tokens.colors.text,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'left',
  },
  subtitle: {
    marginTop: 4,
    color: 'rgba(53, 46, 87, 0.72)',
    fontSize: 12,
    fontFamily: 'Roboto_500Medium',
    lineHeight: 16,
    textAlign: 'left',
  },
  details: {
    marginTop: 2,
    color: 'rgba(53, 46, 87, 0.58)',
    fontSize: 12,
    fontFamily: 'Roboto_500Medium',
    textAlign: 'left',
  },
  price: {
    marginTop: 6,
    color: tokens.colors.accent,
    fontFamily: 'Roboto_700Bold',
    fontSize: 13,
  },
});

