import React, { memo } from 'react';
import { ActivityIndicator } from 'react-native';
import { Box } from './Box';
import { tokens } from './tokens';

export type LoaderProps = {
  fullscreen?: boolean;
  size?: 'small' | 'large';
};

function LoaderInner({ fullscreen, size = 'large' }: LoaderProps) {
  if (fullscreen) {
    return (
      <Box flex={1} align="center" justify="center">
        <ActivityIndicator size={size} color={tokens.colors.accent} />
      </Box>
    );
  }
  return <ActivityIndicator size={size} color={tokens.colors.accent} />;
}

export const Loader = memo(LoaderInner);

