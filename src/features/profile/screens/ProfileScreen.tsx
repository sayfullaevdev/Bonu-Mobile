import React from 'react';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainTabParamList, ProfileStackParamList } from '@app/navigation/types';
import { Screen } from '@widgets/layout/Screen';
import { Box, Stack, Text } from '@shared/ui';
import { ru } from '@shared/i18n/ru';

type Props = CompositeScreenProps<
  NativeStackScreenProps<ProfileStackParamList, 'Profile'>,
  BottomTabScreenProps<MainTabParamList, 'Profile'>
>;

export function ProfileScreen(_props: Props) {
  void _props;
  return (
    <Screen>
      <Stack gap={2}>
        <Text variant="heading">{ru.profile.title}</Text>
        <Text tone="muted">{ru.profile.subtitle}</Text>
        <Box mt={4} bg="surface" radius="lg" p={5} border>
          <Text variant="body">{ru.profile.placeholder}</Text>
        </Box>
      </Stack>
    </Screen>
  );
}
