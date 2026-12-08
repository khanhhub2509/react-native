import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import BookCover from '../BookCover';
import { formatVnd } from '../../constants/formatters';
import { colors, spacing } from '../../theme/tokens';

export default function BookCard({ book, onPress }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={styles.card}><BookCover uri={book.image} style={styles.cover} /><View style={styles.body}><Text numberOfLines={2} style={styles.name}>{book.bookName}</Text><Text numberOfLines={1} style={styles.author}>{book.author?.name || 'Chưa có tác giả'}</Text><Text style={styles.price}>{formatVnd(book.price)}</Text></View></Pressable>;
}
const styles = StyleSheet.create({ card: { flex: 1, minWidth: '46%', maxWidth: '48%', marginBottom: spacing.md, backgroundColor: colors.surface, borderRadius: 16, overflow: 'hidden', shadowColor: '#5F4437', shadowOpacity: 0.1, shadowRadius: 8, elevation: 2 }, cover: { width: '100%', height: 190 }, body: { padding: 12 }, name: { color: colors.ink, fontWeight: '800', fontSize: 14 }, author: { color: colors.muted, fontSize: 12, marginTop: 4 }, price: { color: colors.primary, fontWeight: '800', marginTop: 8 } });
