import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import {
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors, sizes } from '../../config/constants';

export default function EarningsCard() {
  const [earnings, setEarnings] = useState({
    totalEarnings: '',
    pendingPayment: '',
    lastPayment: '',
    paymentDate: '',
  });

  const fetchEarnings = async () => {
    try {
      const response = await fetch('https://your-api-url.com/earnings');
      const data = await response.json();

      setEarnings({
        totalEarnings: data.totalEarnings,
        pendingPayment: data.pendingPayment,
        lastPayment: data.lastPayment,
        paymentDate: data.paymentDate,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEarnings();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>My Earnings</Text>

        <Pressable onPress={() => console.log('history')}>
          <Text style={styles.historyText}>
            View Earnings History
          </Text>
        </Pressable>
      </View>

      {/* Card */}
      <View style={styles.card}>
        {/* Top Section */}
        <View style={styles.topRow}>
          <View style={styles.section}>
            <Text style={styles.label}>Total Earnings</Text>
            <Text style={styles.amount}>
              {earnings.totalEarnings} FCFA
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Pending Payment</Text>
            <Text style={styles.amount}>
              {earnings.pendingPayment} FCFA
            </Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.line} />

        {/* Bottom Section */}
        <View>
          <Text style={styles.bottomAmount}>
            {earnings.lastPayment} FCFA
          </Text>
          <Text style={styles.bottomText}>
            Last Payment on {earnings.paymentDate}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    alignItems: 'center',
  },

  title: {
    fontSize: sizes.smallSmall,
    fontWeight: 'bold',
    color: '#000',
  },

  historyText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },

  card: {
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: 25,
    padding: wp(5),
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  section: {
    width: '48%',
  },

  label: {
    color: '#DDEEDD',
    fontSize: 13,
    marginBottom: 8,
  },

  amount: {
    color: '#fff',
    fontSize: wp(5),
    fontWeight: 'bold',
  },

  line: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginBottom: 12,
  },

  bottomAmount: {
    color: '#DDEEDD',
    fontSize: 14,
    marginBottom: 5,
  },

  bottomText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});