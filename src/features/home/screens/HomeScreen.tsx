import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Screen } from '@widgets/layout/Screen';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList, MainTabParamList } from '@app/navigation/types';
import { tokens } from '@shared/ui/tokens';
import { HOME_BANNER_SLIDES } from '../model/banners';
import { HomeBannerCarousel } from '../ui/HomeBannerCarousel';
import { DiscoverIdeasSection } from '../ui/DiscoverIdeasSection';
import { DISCOVER_IDEA_CARDS } from '../model/discoverIdeas';

type Props = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'HomeMain'>,
  BottomTabScreenProps<MainTabParamList>
>;

/**
 * Один вертикальный скролл: баннер уезжает вверх вместе с контентом (не «прилипает»).
 * У вложенных горизонтальных ScrollView включён nestedScrollEnabled.
 */
export function HomeScreen({ navigation }: Props) {
  return (
    <Screen scroll={false} edges={['left', 'right']} paddingX={0}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
      >
        <HomeBannerCarousel slides={HOME_BANNER_SLIDES} onStartPress={() => navigation.navigate('Catalog')} />
        <View style={styles.padded}>
          <DiscoverIdeasSection cards={DISCOVER_IDEA_CARDS} navigation={navigation} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: tokens.space[6],
  },
  padded: {
    paddingHorizontal: tokens.space[4],
  },
});
