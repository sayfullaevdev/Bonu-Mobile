import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '@shared/ui/tokens';
import { ru } from '@shared/i18n/ru';
import { consoleLogger } from '@shared/lib/logger/Logger';

type Props = { children: ReactNode };

type State = { hasError: boolean; message?: string };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    consoleLogger.error('[ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.box}>
          <Text style={styles.title}>{ru.errorBoundary.title}</Text>
          {this.state.message ? <Text style={styles.msg}>{this.state.message}</Text> : null}
        </View>
      );
    }
    return this.props.children;
  }
}
const styles = StyleSheet.create({
  box: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: tokens.colors.bg,
  },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8, color: tokens.colors.text },
  msg: { color: tokens.colors.muted, textAlign: 'center' },
});

