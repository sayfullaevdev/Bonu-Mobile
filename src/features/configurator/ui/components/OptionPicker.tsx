import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import type { ConfigGroup, Selection } from '../../model/types';
import { Box, Text, tokens } from '@shared/ui';
import { ru } from '@shared/i18n/ru';

type Props = {
  group: ConfigGroup;
  selection: Selection;
  toggleChoice: (groupId: string, choiceId: string) => void;
  setSingleChoice: (groupId: string, choiceId: string) => void;
};

function OptionPickerInner({ group, selection, toggleChoice, setSingleChoice }: Props) {
  const value = selection[group.id] ?? [];
  const isMulti = group.max > 1;

  const onPick = useCallback(
    (choiceId: string) => {
      if (isMulti) toggleChoice(group.id, choiceId);
      else setSingleChoice(group.id, choiceId);
    },
    [group.id, isMulti, setSingleChoice, toggleChoice],
  );

  return (
    <Box mb={5} accessibilityRole="summary" accessibilityLabel={`${group.title} options`}>
      <Text variant="title">
        {group.title}
        {isMulti ? ru.optionPicker.max(group.max) : ''}
      </Text>
      <Box mt={2} row wrap="wrap" style={styles.row}>
        {group.choices.map((c) => {
          const active = value.includes(c.id);
          const limitReached = value.length >= group.max;
          const disabled = limitReached && !active;
          return (
            <Pressable
              key={c.id}
              onPress={() => onPick(c.id)}
              disabled={disabled}
              accessibilityLabel={`${group.title}: ${c.label}`}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={({ pressed }) => [
                styles.chip,
                active && styles.chipActive,
                disabled && styles.chipDisabled,
                pressed && !disabled && styles.chipPressed,
              ]}
            >
              <Text
                variant="caption"
                weight="700"
                style={[styles.chipLabel, active && styles.chipLabelActive, disabled && styles.chipLabelDisabled]}
              >
                {c.label}
              </Text>
              {c.priceModifierCents !== 0 ? (
                <Text variant="caption" tone="muted" style={styles.modifier}>
                  {c.priceModifierCents > 0 ? '+' : ''}
                  {(c.priceModifierCents / 100).toFixed(2)}
                </Text>
              ) : null}
            </Pressable>
          );
        })}
      </Box>
    </Box>
  );
}

export const OptionPicker = memo(OptionPickerInner);

const styles = StyleSheet.create({
  row: { gap: tokens.space[2] },
  chip: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.pill,
    paddingVertical: tokens.space[2],
    paddingHorizontal: tokens.space[3],
    justifyContent: 'center',
  },
  chipActive: {
    borderColor: tokens.colors.accent,
    backgroundColor: tokens.colors.accent,
  },
  chipPressed: { opacity: 0.9 },
  chipDisabled: { opacity: 0.45 },
  chipLabel: { color: tokens.colors.text } as const,
  chipLabelActive: { color: tokens.colors.onPrimary } as const,
  chipLabelDisabled: { color: tokens.colors.text } as const,
  modifier: { marginTop: tokens.space[1] },
});

