import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  ImageBackground,
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ru } from '@shared/i18n/ru';
import { tokens } from '@shared/ui/tokens';
import type { HomeBannerSlide } from '../model/banners';

const WIN_W = Dimensions.get('window').width;
const BANNER_H = Math.round(Dimensions.get('window').height * 0.56);
const AUTO_INTERVAL_MS = 5200;

type Props = {
  slides: HomeBannerSlide[];
  onStartPress: () => void;
};

export function HomeBannerCarousel({ slides, onStartPress }: Props) {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [index, setIndex] = useState(0);
  const [pageW, setPageW] = useState(WIN_W);

  const clearAuto = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startAuto = useCallback(() => {
    clearAuto();
    if (pageW <= 0 || slides.length < 2) return;
    timerRef.current = setInterval(() => {
      const next = (indexRef.current + 1) % slides.length;
      indexRef.current = next;
      setIndex(next);
      scrollRef.current?.scrollTo({ x: next * pageW, animated: true });
    }, AUTO_INTERVAL_MS);
  }, [clearAuto, pageW, slides.length]);

  useEffect(() => {
    startAuto();
    return clearAuto;
  }, [startAuto]);

  const onWrapLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setPageW(w);
  }, []);

  const onScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const x = e.nativeEvent.contentOffset.x;
      const i = Math.round(x / pageW);
      const clamped = Math.min(Math.max(i, 0), slides.length - 1);
      indexRef.current = clamped;
      setIndex(clamped);
      startAuto();
    },
    [pageW, slides.length, startAuto],
  );

  const bottomPad = tokens.space[5] + 28;

  return (
    <View style={[styles.wrap, { height: BANNER_H }]} onLayout={onWrapLayout}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        bounces={false}
        onMomentumScrollEnd={onScrollEnd}
        accessibilityLabel={ru.home.banner.a11yCarousel}
        keyboardShouldPersistTaps="handled"
      >
        {slides.map((slide) => (
          <View key={slide.id} style={{ width: pageW, height: BANNER_H }}>
            <ImageBackground
              source={slide.image}
              style={styles.imageBg}
              resizeMode="cover"
              accessibilityIgnoresInvertColors
            >
              <View style={styles.scrim} />
              <View style={[styles.content, { paddingBottom: bottomPad }]}>
                <View style={styles.textBlock}>
                  <Text style={styles.bannerText} numberOfLines={4}>
                    {slide.text}
                  </Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={ru.home.banner.startCta}
                  onPress={onStartPress}
                  style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
                >
                  <Text style={styles.ctaLabel}>{ru.home.banner.startCta}</Text>
                </Pressable>
              </View>
            </ImageBackground>
          </View>
        ))}
      </ScrollView>

      <View
        style={[
          styles.dots,
          {
            paddingBottom: Math.max(tokens.space[2], insets.bottom ? insets.bottom - 4 : tokens.space[2]),
          },
        ]}
      >
        {slides.map((_, i) => (
          <View key={i} style={[styles.dot, i === index ? styles.dotActive : styles.dotInactive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: WIN_W,
    alignSelf: 'center',
  },
  imageBg: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(53, 46, 87, 0.18)',
  },
  content: {
    paddingHorizontal: tokens.space[5],
    paddingTop: tokens.space[4],
    gap: tokens.space[3],
  },
  textBlock: {
    maxWidth: '96%',
  },
  /** Белый текст, читаемость за счёт тени (одна тень в RN — усилена радиус и плотность). */
  bannerText: {
    fontFamily: 'Nunito_800ExtraBold',
    fontSize: 26,
    lineHeight: 34,
    letterSpacing: 0.15,
    color: tokens.colors.onPrimary,
    textShadowColor: 'rgba(0, 0, 0, 0.82)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 20,
  },
  cta: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.94)',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: tokens.radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.55)',
  },
  ctaPressed: {
    opacity: 0.92,
  },
  ctaLabel: {
    fontFamily: 'Roboto_700Bold',
    fontSize: 16,
    color: tokens.colors.text,
    letterSpacing: 0.2,
  },
  dots: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingTop: tokens.space[2],
  },
  dot: {
    height: 4,
    borderRadius: 2,
  },
  dotActive: {
    width: 24,
    backgroundColor: tokens.colors.onPrimary,
  },
  dotInactive: {
    width: 10,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
});
