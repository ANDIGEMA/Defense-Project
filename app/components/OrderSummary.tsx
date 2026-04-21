import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { s, vs } from 'react-native-size-matters';
import { colors } from '../config/constants';

interface OrderSummaryProps {
  subtotal: string | number;
  deliveryFee: string | number;
  total: string | number;
  onPaymentPress?: () => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ subtotal, deliveryFee, total, onPaymentPress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.summaryCard}>
        {/* Subtotal Row */}
        <View style={styles.row}>
          <Text style={styles.label}>Subtotal</Text>
          <Text style={styles.value}>${subtotal}</Text>
        </View>

        {/* Delivery/Secondary Row */}
        <View style={styles.row}>
          <Text style={styles.label}>Delivery Fee</Text>
          <Text style={styles.value}>${deliveryFee}</Text>
        </View>

        {/* Divider line */}
        <View style={styles.divider} />

        {/* Total Row */}
        <View style={styles.row}>
          <Text style={[styles.label, { color: '#FFFFFF'}]}>Total</Text>
          <Text style={styles.totalValue}>${total}</Text>
        </View>

        {/* Payment Button moved inside the card */}
        <TouchableOpacity 
          style={styles.paymentButton} 
          onPress={onPaymentPress}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Proceed to Payment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: s(10), 
    marginBottom: vs(5),
  },
  summaryCard: {
    backgroundColor: colors.textDarkGreen, 
    paddingHorizontal: s(14),
    paddingVertical: vs(12), // Reduced vertical padding
    borderRadius: s(16),
    borderWidth: 0,
    elevation: 0, 
    shadowOpacity: 0, 
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: vs(3), // Reduced from 6
  },
  label: {
    color: '#FFFFFF',
    fontSize: s(13),
    fontWeight: '500',
  },
  value: {
    color: '#FFFFFF',
    fontSize: s(13),
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#FFFFFF',
    marginVertical: vs(6), // Reduced from 10
    opacity: 0.2,
  },
  totalValue: {
    color: '#FFFFFF',
    fontSize: s(13),
    fontWeight: 'bold',
  },
  paymentButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: vs(10), // Reduced from 12
    borderRadius: s(12),
    marginTop: vs(12), // Reduced from 20
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.textDarkGreen,
    fontSize: s(12),
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});

export default OrderSummary;