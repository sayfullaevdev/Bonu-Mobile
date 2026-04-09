import React, { memo, useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import type { ConfigGroup, Selection } from '../../model/types';
import { ConstructorOptionCard } from './ConstructorOptionCard';
import { tokens } from '@shared/ui';

type Props = {
  group: ConfigGroup;
  selection: Selection;
  toggleChoice: (groupId: string, choiceId: string) => void;
  setSingleChoice: (groupId: string, choiceId: string) => void;
};

function ConstructorOptionsGridInner({ group, selection, toggleChoice, setSingleChoice }: Props) {
  const value = selection[group.id] ?? [];
  const isMulti = group.max > 1;

  const onPress = useCallback(
    (choiceId: string) => {
      if (isMulti) toggleChoice(group.id, choiceId);
      else setSingleChoice(group.id, choiceId);
    },
    [group.id, isMulti, setSingleChoice, toggleChoice],
  );

  return (
    <FlatList
      data={group.choices}
      keyExtractor={(c) => c.id}
      numColumns={2}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => {
        const selected = value.includes(item.id);
        const limitReached = value.length >= group.max;
        const disabled = isMulti && limitReached && !selected;
        return (
          <View style={styles.cell}>
            <ConstructorOptionCard choice={item} selected={selected} disabled={disabled} onPress={() => onPress(item.id)} />
          </View>
        );
      }}
    />
  );
}

export const ConstructorOptionsGrid = memo(ConstructorOptionsGridInner);

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: tokens.space[4],
    paddingBottom: tokens.space[8],
    paddingTop: tokens.space[3],
  },
  row: {
    gap: tokens.space[3],
    paddingBottom: tokens.space[3],
  },
  cell: {
    flex: 1,
  },
});

