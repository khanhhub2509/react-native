import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../../theme/tokens';

export function LoadingState({ label = 'Đang tải dữ liệu…' }) {
  return <View style={styles.root}><ActivityIndicator color={colors.primary} /><Text style={styles.text}>{label}</Text></View>;
}
export function EmptyState({ label }) { return <View style={styles.root}><Text style={styles.text}>{label}</Text></View>; }
export function ErrorState({ message, onRetry }) { return <View style={styles.root}><Text style={styles.error}>{message}</Text><Pressable onPress={onRetry} style={styles.button}><Text style={styles.buttonText}>Thử tải lại</Text></Pressable></View>; }
const styles = StyleSheet.create({ root: { alignItems: 'center', justifyContent: 'center', padding: spacing.lg, minHeight: 150 }, text: { color: colors.muted, marginTop: spacing.sm, textAlign: 'center' }, error: { color: '#A33A30', textAlign: 'center' }, button: { backgroundColor: colors.primary, borderRadius: 10, marginTop: spacing.md, paddingHorizontal: spacing.md, paddingVertical: 10 }, buttonText: { color: '#fff', fontWeight: '700' } });
