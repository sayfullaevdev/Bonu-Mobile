import React, { memo } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ConfigGroup, Selection } from '../../model/types';
import { Box, Text, tokens } from '@shared/ui';
import { STEP_ICONS, type StepKey } from '../assets/constructorAssets';

type Props = {
  groups: ConfigGroup[];
  step: number;
  selection: Selection;
  onStepPress: (index: number) => void;
  style?: StyleProp<ViewStyle>;
};

function stepKey(groupId: string): StepKey {
  switch (groupId) {
    case 'shape':
      return 'shape';
    case 'flavor':
      return 'flavor';
    case 'color':
      return 'color';
    case 'toppings':
      return 'toppings';
    case 'print':
      return 'print';
    default:
      return 'shape';
  }
}

function isCompleted(group: ConfigGroup, selection: Selection) {
  const picked = selection[group.id] ?? [];
  return picked.length > 0;
}

function ConstructorStepRailInner({ groups, step, selection, onStepPress, style }: Props) {
  return (
    <Box
      style={[
        styles.wrap,
        style,
      ]}
      accessibilityRole="tablist"
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {groups.map((g, idx) => {
          const active = idx === step;
          const done = isCompleted(g, selection);
          const icon = STEP_ICONS[stepKey(g.id)];
          return (
            <Pressable
              key={g.id}
              onPress={() => onStepPress(idx)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={({ pressed }) => [styles.item, active && styles.itemActive, pressed && styles.itemPressed]}
            >
              <View style={styles.iconWrap}>
                <Image source={icon} style={styles.icon} resizeMode="contain" />
                {done ? (
                  <View style={styles.checkBadge} accessibilityLabel="Готово">
                    <Ionicons name="checkmark" size={14} color={tokens.colors.tabBar} />
                  </View>
                ) : null}
              </View>
              <Text style={[styles.label, active && styles.labelActive]} numberOfLines={1}>
                {g.title}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </Box>
  );
}

export const ConstructorStepRail = memo(ConstructorStepRailInner);

const styles = StyleSheet.create({
  wrap: {
    width: 82,
    backgroundColor: tokens.colors.tabBar,
    alignItems: 'stretch',
    borderTopRightRadius: 18,
    borderBottomRightRadius: 0,
  },
  scrollContent: {
    paddingVertical: tokens.space[3],
  },
  item: {
    alignItems: 'center',
    paddingVertical: 12,
    gap: 10,
  },
  itemActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  itemPressed: { opacity: 0.92 },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  icon: {
    width: 34,
    height: 34,
    tintColor: tokens.colors.tabBarActive,
  },
  checkBadge: {
    position: 'absolute',
    right: 6,
    top: 6,
    width: 18,
    height: 18,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6EE7B7',
    borderWidth: 2,
    borderColor: tokens.colors.tabBar,
  },
  label: {
    color: tokens.colors.tabBarInactive,
    fontFamily: 'Roboto_700Bold',
    fontSize: 12,
  },
  labelActive: {
    color: tokens.colors.tabBarActive,
  },
});

