import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Animated, Dimensions, FlatList, Platform, Pressable, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CatalogFlowParamList, MainTabParamList } from '@app/navigation/types';
import { Box, Button, EmptyState, Text, tokens } from '@shared/ui';
import { useCartStore } from '@entities/cart/state/cartStore';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useConfiguratorActions,
  useConfiguratorIsComplete,
  useConfiguratorLocalTotalCents,
  useConfiguratorSelection,
} from '../../model/store';
import { useConfiguratorPricePreviewQuery, useConfiguratorSchemaQuery } from '../../api/queries';
import { Screen } from '@widgets/layout/Screen';
import { ConfiguratorSkeleton } from '../components/ConfiguratorSkeleton';
import { ru } from '@shared/i18n/ru';
import { ConstructorStepRail } from '../components/ConstructorStepRail';
import { CakePreview } from '../components/CakePreview';
import { ConstructorOptionCard } from '../components/ConstructorOptionCard';
import type { FlavorKey, ShapeKey } from '../assets/constructorAssets';

const PREVIEW_VIEWS = ['front', 'top', 'cut'] as const;

const noopPress = () => {};

function pickSingle(selection: Record<string, string[] | undefined>, groupId: string) {
  const v = selection[groupId];
  return v && v.length > 0 ? v[0] : undefined;
}

type Props = CompositeScreenProps<
  NativeStackScreenProps<CatalogFlowParamList, 'Configurator'>,
  BottomTabScreenProps<MainTabParamList>
>;

export function ConfiguratorScreen({ route, navigation }: Props) {
  const { productId } = route.params;
  const { width: screenWidth } = Dimensions.get('window');
  const insets = useSafeAreaInsets();

  useLayoutEffect(() => {
    const parent = navigation.getParent();
    if (!parent) return;
    parent.setOptions({ tabBarStyle: { display: 'none' } });
    return () => {
      parent.setOptions({ tabBarStyle: undefined });
    };
  }, [navigation]);

  const { setProductId, reset, toggleChoice, setSingleChoice } = useConfiguratorActions();
  const selection = useConfiguratorSelection();
  const localTotalCents = useConfiguratorLocalTotalCents();
  const isComplete = useConfiguratorIsComplete();

  const schemaQuery = useConfiguratorSchemaQuery(productId);
  const priceQuery = useConfiguratorPricePreviewQuery(productId);
  const addLine = useCartStore((s) => s.addLine);

  const [step, setStep] = useState(0);
  const anim = useRef(new Animated.Value(0)).current;
  const [previewIndex, setPreviewIndex] = useState(0);

  useEffect(() => {
    setProductId(productId);
    return () => reset();
  }, [productId, reset, setProductId]);

  const schema = schemaQuery.data;
  const title = ru.configurator.productTitle(productId);
  const totalSteps = schema?.groups.length ?? 0;

  useEffect(() => {
    if (totalSteps === 0) return;
    setStep((s) => Math.min(Math.max(s, 0), totalSteps - 1));
  }, [totalSteps]);

  useEffect(() => {
    if (!schema?.groups[step]) return;
    anim.setValue(0);
    Animated.timing(anim, {
      toValue: 1,
      duration: 180,
      useNativeDriver: true,
    }).start();
  }, [step, schema]);

  const group = schema?.groups[step];
  const isColorStep = group?.id === 'color';
  const canNext = totalSteps > 0 && step < totalSteps - 1;
  const isLastStep = totalSteps > 0 && step === totalSteps - 1;

  const choicePressHandlers = useMemo(() => {
    if (!schema) return null;
    const g = schema.groups[step];
    if (!g) return null;
    const gid = g.id;
    const multi = g.max > 1;
    const m = new Map<string, () => void>();
    for (const c of g.choices) {
      const id = c.id;
      m.set(id, () => {
        if (multi) toggleChoice(gid, id);
        else setSingleChoice(gid, id);
      });
    }
    return m;
  }, [schema, step, toggleChoice, setSingleChoice]);

  const colorChoicePressHandlers = useMemo(() => {
    if (!schema || !isColorStep) return null;
    const g = schema.groups[step];
    if (!g) return null;
    const m = new Map<string, () => void>();
    for (const c of g.choices) {
      const id = c.id;
      m.set(id, () => setSingleChoice(g.id, id));
    }
    return m;
  }, [schema, step, isColorStep, setSingleChoice]);

  const previewShape = ((pickSingle(selection, 'shape') as ShapeKey | undefined) ?? 'small_standard') as ShapeKey;
  const previewFlavor = pickSingle(selection, 'flavor') as FlavorKey | undefined;
  const previewShowColor = !!pickSingle(selection, 'color');

  const listExtraData = useMemo(() => `${group?.id ?? ''}:${(group ? (selection[group.id] ?? []).join(',') : '')}`, [group, selection]);
  
  // Константы размеров
  const railWidth = 82;
  const railGap = 12;
  const contentLeft = railWidth + railGap;
  const ctaHeight = 58;
  
  // Отступ кнопки снизу. Используем safe area, чтобы на iPhone с "челкой" она не была слишком низко
  const ctaBottom = Math.max(insets.bottom, 16); 
  
  // Отступ внутри списка, чтобы карточки не прятались под кнопкой
  const listPaddingBottom = ctaHeight + ctaBottom + 20;

  const stickyHeaderHeight = 64 + 330;
  // Укорачиваем меню сверху, низ оставляем прижатым (bottom: 0)
  const railTop = stickyHeaderHeight + 18;

  const headerCurrency = 'UZS';
  const headerAmount = useMemo(() => {
    const hasAnySelection = Object.values(selection).some((arr) => (arr?.length ?? 0) > 0);
    if (!hasAnySelection) return '0';
    const data = priceQuery.data;
    const amount = data ? Math.round(data.cents / 100) : localTotalCents !== null && localTotalCents !== undefined ? Math.round(localTotalCents / 100) : null;
    if (amount === null) return '';
    // format: 10 000 / 100 000 / 1 000 000
    return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }, [localTotalCents, priceQuery.data, selection]);

  const selectedColorHex = useMemo(() => {
    const colorId = selection.color?.[0];
    if (!colorId || !schema) return undefined;
    const g = schema.groups.find((x) => x.id === 'color');
    const c = g?.choices.find((x) => x.id === colorId);
    const meta = (c?.metadata ?? {}) as Record<string, unknown>;
    const swatch = typeof meta.swatch === 'string' ? meta.swatch : undefined;
    // don't tint for the "pipette" pseudo-choice
    const isPicker = meta.isPicker === true;
    return isPicker ? undefined : swatch;
  }, [schema, selection.color]);

  if (schemaQuery.isPending) {
    return (
      <Screen scroll>
        <ConfiguratorSkeleton />
      </Screen>
    );
  }

  if (schemaQuery.isError || !schema) {
    return (
      <Screen>
        <EmptyState
          title={ru.configurator.loadError}
          description={schemaQuery.error?.message}
          actionTitle={ru.configurator.retry}
          onActionPress={() => schemaQuery.refetch()}
        />
      </Screen>
    );
  }

  return (
    <View style={styles.root}>
      <View style={styles.main}>
        <Screen paddingX={0} edges={['top', 'left', 'right']}>
          {group ? (
            <Animated.View style={[styles.step, { opacity: anim }]}>
              <FlatList
                key={group.id}
                data={group.choices}
                keyExtractor={(c) => c.id}
                numColumns={isColorStep ? 5 : 2}
                columnWrapperStyle={isColorStep ? styles.colorRow : styles.row}
                contentContainerStyle={[
                  styles.listContent,
                  { paddingTop: stickyHeaderHeight, paddingBottom: listPaddingBottom },
                ]}
                showsVerticalScrollIndicator={false}
                extraData={listExtraData}
                removeClippedSubviews={Platform.OS === 'android'}
                windowSize={9}
                maxToRenderPerBatch={10}
                updateCellsBatchingPeriod={40}
                initialNumToRender={isColorStep ? 15 : 8}
                renderItem={({ item }) => {
                  const value = selection[group.id] ?? [];
                  const isMulti = group.max > 1;
                  const selected = value.includes(item.id);
                  const limitReached = value.length >= group.max;
                  const disabled = isMulti && limitReached && !selected;
                  const meta = (item.metadata ?? {}) as Record<string, unknown>;
                  const swatch = typeof meta.swatch === 'string' ? meta.swatch : undefined;
                  const isPicker = meta.isPicker === true;

                  if (isColorStep && swatch) {
                    const onColorPress = colorChoicePressHandlers?.get(item.id);
                    return (
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={item.label}
                        onPress={onColorPress}
                        style={({ pressed }) => [styles.colorCell, pressed && { opacity: 0.9 }]}
                      >
                        <View style={[styles.colorDot, { backgroundColor: swatch }, selected && styles.colorDotSelected]} />
                        {isPicker ? (
                          <View style={styles.colorPickerIcon}>
                            <Ionicons name="color-wand-outline" size={16} color={tokens.colors.text} />
                          </View>
                        ) : null}
                      </Pressable>
                    );
                  }
                  const onCardPress = choicePressHandlers?.get(item.id) ?? noopPress;
                  return (
                    <View style={styles.cell}>
                      <ConstructorOptionCard choice={item} selected={selected} disabled={disabled} onPress={onCardPress} />
                    </View>
                  );
                }}
              />

              {/* Фиксированная шапка и превью */}
              <View pointerEvents="box-none" style={styles.stickyOverlay}>
                <View style={styles.headerRow}>
                  <View style={styles.headerLeft}>
                    <Pressable
                      onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Constructor', { screen: 'Configurator', params: { productId } })}
                      style={styles.headerBackBtn}
                    >
                      <Ionicons name="chevron-back" size={32} color={tokens.colors.text} />
                    </Pressable>
                    <Text style={styles.headerTitle}>Творить</Text>
                  </View>

                  <View style={styles.headerRight}>
                    <View style={styles.priceRow}>
                      <Text style={styles.priceCurrency}>{headerCurrency}</Text>
                      <Text style={styles.priceAmount}>{headerAmount}</Text>
                    </View>
                    {isLastStep ? (
                      <Pressable style={styles.headerIconBtn}>
                        <Ionicons name="cart-outline" size={20} color={tokens.colors.text} />
                      </Pressable>
                    ) : null}
                  </View>
                </View>

                {/* Убрали marginLeft сдвигающий превью, теперь оно ровно по центру */}
                <View style={styles.previewWrap}>
                  <FlatList
                    data={PREVIEW_VIEWS}
                    keyExtractor={(v) => v}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    removeClippedSubviews={Platform.OS === 'android'}
                    windowSize={3}
                    maxToRenderPerBatch={3}
                    initialNumToRender={3}
                    onMomentumScrollEnd={(e) => {
                      const x = e.nativeEvent.contentOffset.x;
                      const w = e.nativeEvent.layoutMeasurement.width || 1;
                      setPreviewIndex(Math.round(x / w));
                    }}
                    renderItem={({ item }) => (
                      <View style={styles.previewPage}>
                        <CakePreview
                          shape={previewShape}
                          flavor={previewFlavor}
                          showColorLayer={previewShowColor}
                          view={item}
                          colorHex={selectedColorHex}
                          contentStyle={styles.previewCakeFill}
                        />
                      </View>
                    )}
                  />
                  <View style={styles.previewDots}>
                    {PREVIEW_VIEWS.map((_, i) => (
                      <View key={i} style={[styles.previewDot, i === previewIndex && styles.previewDotActive]} />
                    ))}
                  </View>
                </View>
              </View>
            </Animated.View>
          ) : null}
        </Screen>

        {/* Контейнер для кнопки "Далее" */}
        <View pointerEvents="box-none" style={styles.footer}>
          <View style={[styles.ctaWrap, { bottom: ctaBottom, left: contentLeft }]}>
            <Button
              variant="cta"
              title={isLastStep ? ru.configurator.addToCart : ru.configurator.next}
              disabled={isLastStep ? !priceQuery.data || !isComplete : !canNext}
              onPress={() => {
                if (!isLastStep) {
                  setStep((s) => s + 1);
                } else {
                  const snap = priceQuery.data;
                  if (snap) {
                    addLine({ productId, title, quantity: 1, unitPriceCents: snap.cents, currency: 'UZS' });
                    navigation.navigate('Cart', { screen: 'CartMain' });
                  }
                }
              }}
              style={{ minHeight: ctaHeight }}
            />
          </View>
        </View>
      </View>

      {/* Левое меню — прижато к низу (bottom: 0) */}
      <ConstructorStepRail
        groups={schema.groups}
        step={step}
        selection={selection}
        onStepPress={setStep}
        style={[styles.rail, { top: railTop, bottom: 0 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.bg },
  main: { flex: 1 },
  rail: {
    position: 'absolute',
    left: 0,
    width: 82,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    zIndex: 20,
    // bottom: 0 задается инлайново для гибкости
  },
  step: { flex: 1 },
  listContent: {
    paddingLeft: 94,
    paddingRight: tokens.space[4],
  },
  row: { gap: tokens.space[3], paddingBottom: tokens.space[3] },
  colorRow: { justifyContent: 'space-between', paddingBottom: 14 },
  cell: { flex: 1 },
  colorCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  colorDot: {
    width: 46,
    height: 46,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(53, 46, 87, 0.10)',
  },
  colorDotSelected: {
    borderWidth: 3,
    borderColor: tokens.colors.accent,
  },
  colorPickerIcon: {
    position: 'absolute',
    width: 46,
    height: 46,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRow: {
    paddingLeft: 16,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 6,
    paddingTop: 8,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { fontFamily: 'Roboto_800ExtraBold', fontSize: 28, color: tokens.colors.text },
  headerRight: { alignItems: 'flex-end', gap: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'flex-start' },
  priceCurrency: { fontFamily: 'Roboto_700Bold', fontSize: 14, color: tokens.colors.text, marginTop: 2, marginRight: 4 },
  priceAmount: { fontFamily: 'Roboto_800ExtraBold', fontSize: 22, color: tokens.colors.text, lineHeight: 26 },
  headerIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#A18F9A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBackBtn: { height: 40, justifyContent: 'center' },
  stickyOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: tokens.colors.bg,
    zIndex: 10,
  },
  previewWrap: { 
    alignItems: 'center', 
    width: '100%' 
  },
  previewPage: {
    width: Dimensions.get('window').width,
    alignItems: 'center',
  },
  previewCakeFill: {
    width: '100%',
  },
  previewDots: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 8,
    alignSelf: 'center',
  },
  previewDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(53, 46, 87, 0.22)',
  },
  previewDotActive: {
    backgroundColor: tokens.colors.accent,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 120, // Ограничиваем высоту, чтобы не блокировать клики выше
  },
  ctaWrap: {
    position: 'absolute',
    right: 16,
  },
});