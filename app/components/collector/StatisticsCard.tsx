import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import { colors, sizes } from '../../config/constants';

export default function StatisticsCard() {
  const [activeTab, setActiveTab] = useState('Daily');

  const [stats, setStats] = useState({
    wasteCollected: 0,
    currentPoints: 0,
  });

  const fetchStatistics = async (period: string) => {
    try {
      const response = await fetch(
        `https://your-api-url.com/statistics?period=${period}`
      );

      const data = await response.json();

      setStats({
        wasteCollected: data.wasteCollected,
        currentPoints: data.currentPoints,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStatistics(activeTab);
  }, [activeTab]);
 
  return (
    <View>
      <Text style={styles.title}>All Time Statistics</Text>

      <View style={styles.tabRow}>
        {['Daily', 'Weekly', 'Monthly'].map((item) => (
          <Pressable
            key={item}
            onPress={() => setActiveTab(item)}
            style={[
              styles.tabButton,
              activeTab === item && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === item && styles.activeText,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.cardRow}>
        <View style={styles.greenCard}>
          <Text style={styles.bigText}>
            {stats.wasteCollected} Kg
          </Text>
          <Text style={styles.smallText}>waste collected</Text>
        </View>

        <View style={styles.lightCard}>
          <Text style={styles.bigTextDark}>
            {stats.currentPoints}
          </Text>
          <Text style={styles.smallTextDark}>Current points</Text>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({

  title: {
    fontSize: sizes.smallSmall,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  tabRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },

  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: '#F2F2F2',
    marginRight: 10,
  },

  activeTab: {
    backgroundColor: colors.primary,
  },

  tabText: {
    color: '#000',
    fontWeight: '500',
    fontSize: 14,
  },

  activeText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  greenCard: {
    width: '48%',
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 20,
  },

  lightCard: {
    width: '48%',
    backgroundColor: '#DFF7F2',
    borderRadius: 20,
    padding: 18,
  },

  bigText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },

  smallText: {
    fontSize: 12,
    color: '#DDEEDD',
    marginTop: 8,
  },

  bigTextDark: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },

  smallTextDark: {
    fontSize: 14,
    color: '#555',
    marginTop: 8,
  },
});