import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type Props = {
  title: string;
  quantity: string;
  price: string;

  iconName?: any;
  iconColor?: string;
  iconBg?: string;

  priceColor?: string;

  onPressCart?: () => void;

  style?: ViewStyle;
};

export default function WasteItemCard({
  title,
  quantity,
  price,
  iconName = 'cube-outline',
  iconColor = '#2e7d32',
  iconBg = '#e6f4ea',
  priceColor = '#2e7d32',
  onPressCart,
  style,
}: Props) {
  return (
    <View style={[styles.card, style]}>
      
      {/* Left Section */}
      <View style={styles.leftSection}>
        <View style={[styles.iconContainer, { backgroundColor: iconBg }]}>
          <MaterialCommunityIcons name={iconName} size={24} color={iconColor} />
        </View>

        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{quantity}</Text>
        </View>
      </View>

      {/* Right Section */}
      <View style={styles.rightSection}>
        <Text style={[styles.price, { color: priceColor }]}>{price}</Text>

        <TouchableOpacity onPress={onPressCart}>
          <MaterialCommunityIcons name="cart-outline" size={20} color="#888" />
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },

  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  title: {
    fontSize: 12, // further reduced
    fontWeight: '600',
    color: '#1b1b1b',
  },

  subtitle: {
    fontSize: 10, // further reduced
    color: '#9e9e9e',
    marginTop: 2,
  },

  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 45,
  },

  price: {
    fontSize: 12, // further reduced
    fontWeight: '700',
    marginBottom: 5,
  },
});