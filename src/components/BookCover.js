import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/tokens';
import { buildApiUrl } from '../config/environment';

function resolveBookImage(uri) {
  if (/^(https?:|file:|data:)/i.test(uri)) return uri;
  return buildApiUrl(`/uploads/${encodeURIComponent(uri)}`);
}

export default function BookCover({ uri, style }) {
  if (!uri) {
    return <View style={[styles.placeholder, style]}><Ionicons name="book-outline" size={30} color={colors.muted} /></View>;
  }

  return <Image source={{ uri: resolveBookImage(uri) }} style={[styles.image, style]} />;
}

const styles = StyleSheet.create({
  image: { backgroundColor: colors.placeholder },
  placeholder: { backgroundColor: colors.placeholder, alignItems: 'center', justifyContent: 'center' },
});
