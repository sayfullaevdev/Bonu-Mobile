import React, { useCallback } from 'react';
import { Dimensions, ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '@app/navigation/types';
import { Box, tokens } from '@shared/ui';
import { ru } from '@shared/i18n/ru';
import type { DiscoverIdeaCard } from '../model/discoverIdeas';

type HomeNavigation = NativeStackNavigationProp<HomeStackParamList, 'HomeMain'>;

const SCREEN_W = Dimensions.get('window').width;
const H_PAD = tokens.space[4];
/** Ширина контента с учётом отступов экрана — карточки почти на всю колонку, между ними зазор. */
const CONTENT_INNER = SCREEN_W - H_PAD * 2;
/** Чуть уже полной колонки — виден край следующей карточки при свайпе. */
const CARD_W = Math.round(CONTENT_INNER * 0.88);
const CARD_H = 340;
const CARD_GAP = tokens.space[4];

type Props = {
  cards: DiscoverIdeaCard[];
  navigation: HomeNavigation;
};

export function DiscoverIdeasSection({ cards, navigation }: Props) {
  const onCatalog = useCallback(() => navigation.navigate('Catalog'), [navigation]);

  return (
    <Box mt={4}>
      <Text style={styles.sectionTitle}>{ru.home.discover.sectionTitle}</Text>
      <ScrollView
        horizontal
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={CARD_W + CARD_GAP}
        snapToAlignment="start"
        disableIntervalMomentum
        contentContainerStyle={styles.scrollContent}
      >
        {cards.map((card, i) => (
          <Pressable
            key={card.id}
            accessibilityRole="button"
            accessibilityLabel={`${card.title}. ${card.cta}`}
            onPress={onCatalog}
            style={({ pressed }) => [
              styles.cardWrap,
              { width: CARD_W, height: CARD_H, marginRight: i < cards.length - 1 ? CARD_GAP : 0 },
              pressed && styles.cardPressed,
            ]}
          >
            <ImageBackground
              source={card.image}
              style={styles.imageBg}
              resizeMode="cover"
              imageStyle={styles.imageRadius}
            >
              <View style={styles.overlay}>
                <Text style={styles.cardTitle} numberOfLines={2}>
                  {card.title}
                </Text>
                <View style={styles.ghostBtn}>
                  <Text style={styles.ghostBtnText}>{card.cta}</Text>
                </View>
              </View>
            </ImageBackground>
          </Pressable>
        ))}
      </ScrollView>
    </Box>
  );
}

const CARD_RADIUS = 24;
const styles = StyleSheet.create({
  sectionTitle: {
    fontFamily: 'Roboto_800ExtraBold',
    fontSize: 22,
    lineHeight: 28,
    color: tokens.colors.text,
    marginBottom: tokens.space[4],
  },
  scrollContent: {
    paddingRight: H_PAD,
    paddingBottom: tokens.space[1],
  },
  cardWrap: {
    borderRadius: CARD_RADIUS,
    overflow: 'hidden',
    backgroundColor: tokens.colors.border,
  },
  cardPressed: {
    opacity: 0.95,
    transform: [{ scale: 0.992 }],
  },
  imageBg: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  imageRadius: {
    borderRadius: CARD_RADIUS,
  },
  overlay: {
    paddingHorizontal: tokens.space[4],
    paddingTop: tokens.space[7],
    paddingBottom: tokens.space[5],
    backgroundColor: 'rgba(53, 46, 87, 0.48)',
    borderBottomLeftRadius: CARD_RADIUS,
    borderBottomRightRadius: CARD_RADIUS,
  },
  cardTitle: {
    fontFamily: 'Roboto_700Bold',
    fontSize: 20,
    lineHeight: 26,
    color: tokens.colors.onPrimary,
    marginBottom: tokens.space[4],
  },
  ghostBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: tokens.radius.pill,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.95)',
    backgroundColor: 'transparent',
  },
  ghostBtnText: {
    fontFamily: 'Roboto_700Bold',
    fontSize: 15,
    color: tokens.colors.onPrimary,
    letterSpacing: 0.3,
  },
});
