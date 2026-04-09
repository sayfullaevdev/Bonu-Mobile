import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Box, Stack, tokens } from '@shared/ui';

function Bar({ w }: { w: number }) {
  return <View style={[styles.bar, { width: w }]} />;
}

function ConfiguratorSkeletonInner() {
  return (
    <Box flex={1} py={4}>
      <Stack gap={4}>
        <Bar w={180} />
        <Bar w={120} />
        <Box mt={2}>
          <Stack gap={3}>
            <Bar w={140} />
            <Box row wrap="wrap" style={styles.row}>
              <View style={styles.chip} />
              <View style={styles.chip} />
              <View style={styles.chip} />
            </Box>
          </Stack>
        </Box>
        <Box mt={4} bg="surface2" radius="md" p={4} style={styles.summary} />
      </Stack>
    </Box>
  );
}

export const ConfiguratorSkeleton = memo(ConfiguratorSkeletonInner);

const styles = StyleSheet.create({
  bar: {
    height: 14,
    borderRadius: 8,
    backgroundColor: tokens.colors.skeleton,
  },
  row: { gap: tokens.space[2] },
  chip: {
    height: 44,
    width: 120,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.colors.skeleton,
  },
  summary: { height: 64 },
});

