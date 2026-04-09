import React, { memo } from 'react';
import { Button } from './Button';
import { Box } from './Box';
import { Stack } from './Stack';
import { Text } from './Text';

export type EmptyStateProps = {
  title: string;
  description?: string;
  actionTitle?: string;
  onActionPress?: () => void;
};

function EmptyStateInner({ title, description, actionTitle, onActionPress }: EmptyStateProps) {
  return (
    <Box flex={1} align="center" justify="center" px={6} py={6}>
      <Stack gap={3} align="center">
        <Text variant="title" align="center">
          {title}
        </Text>
        {description ? (
          <Text variant="body" tone="muted" align="center">
            {description}
          </Text>
        ) : null}
        {actionTitle && onActionPress ? (
          <Box mt={2} w={240}>
            <Button title={actionTitle} onPress={onActionPress} />
          </Box>
        ) : null}
      </Stack>
    </Box>
  );
}

export const EmptyState = memo(EmptyStateInner);

