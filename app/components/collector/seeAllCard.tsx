import React from 'react';
import { StyleSheet, Text, View, Image, ImageSourcePropType, TouchableOpacity } from 'react-native';
import { colors, sizes } from '../../config/constants';

interface SeeAllCardProps {
  title?: string;
  image: ImageSourcePropType;
  name: string;
  onPress?: () => void;
}

export default function SeeAllCard({ title, image, name, onPress }: SeeAllCardProps) {
  return (
    <TouchableOpacity 
      activeOpacity={0.9} 
      onPress={onPress} 
      style={styles.container}
    >
      <View style={styles.card}>
        <View style={styles.imageWrapper}>
          <Image source={image} style={styles.image} />
        </View>
        <View style={styles.contentArea}>
          <Text style={styles.nameText} numberOfLines={4}>{name}</Text>
          <View style={styles.footer}>
            <View style={styles.dot} />
            <Text style={styles.typeText}>{title || 'Waste'}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 2,
    width: 155,
    marginRight: 15,
  },
  card: {
    width: '100%',
    height: 210,
    borderRadius: 20,
    backgroundColor: colors.surface,
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderMuted,
  },
  imageWrapper: {
    width: '100%',
    height: 135, // Slightly taller since badge is removed
    backgroundColor: colors.backgroundMuted,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  contentArea: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
  },
  nameText: {
    fontSize: sizes.small,
    fontWeight: '700',
    color: colors.text,
    lineHeight: 16,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#76BA1B',
    marginRight: 6,
  },
  typeText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textGray,
    textTransform: 'uppercase',
  },
});
