import React from 'react';
import { StyleSheet, View, ScrollView, StatusBar, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import WastePricesScreen from '../../components/recycler/WastePricesScreen';
import { HomeHeader } from '../../components';
import RecyclerButtonCard from '../../components/recycler/recyclerButtonCard';
import WasteItemCard from '../../components/recycler/WasteItemCard';
import { RecyclerStackParamList } from '../../types/route';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// Combine ONLY your existing types
type NavProp = NativeStackNavigationProp<RecyclerStackParamList>;

export default function RecyclerScreen() {
  const navigation = useNavigation<NavProp>();

  return (
    <View style={styles.container}>
      {/* 1. Static Header */}
      <HomeHeader />

      {/* 2. Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Waste Prices */}
        <WastePricesScreen />

        {/* Buttons Section */}
        <View style={styles.buttons}>
          <RecyclerButtonCard />
        </View>

        {/* Available Materials Section */}
        <View style={styles.materialsSection}>
          
          {/* Header Row */}
          <View style={styles.materialsHeader}>
            <Text style={styles.sectionTitle}>Available Materials</Text>

            <TouchableOpacity onPress={() => navigation.navigate('SeeAll')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {/* Items */}
          <WasteItemCard
            title="Organic Waste"
            quantity="2.5 T available"
            price="50 FCFA/kg"
            iconName="leaf"
            onPressCart={() => console.log('Add Organic')}
          />

          <WasteItemCard
            title="Plastic"
            quantity="1.2 T available"
            price="120 FCFA/kg"
            iconName="recycle"
            iconColor="#1565c0"
            iconBg="#e3f2fd"
            priceColor="#1565c0"
          />

          <WasteItemCard
            title="Metal"
            quantity="800 kg"
            price="200 FCFA/kg"
            iconName="hammer"
            iconColor="#6d4c41"
            iconBg="#efebe9"
          />

          {/* Items */}
          <WasteItemCard
            title="Cardboard Waste"
            quantity="2.5 T available"
            price="50 FCFA/kg"
            iconName="leaf"
            onPressCart={() => console.log('Add Organic')}
          />

          {/* Items */}
          <WasteItemCard
            title="Aluminium Waste"
            quantity="2.5 T available"
            price="50 FCFA/kg"
            iconName="leaf"
            onPressCart={() => console.log('Add Organic')}
          />

        </View>

        {/* Bottom Spacer */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  buttons: {
    marginTop: 10,
  },

  materialsSection: {
    marginTop: 12,
    gap: 5,
  },

  materialsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1b1b1b',
  },

  seeAll: {
    fontSize: 13,
    color: '#2e7d32',
    fontWeight: '500',
  },

  bottomSpacer: {
    height: 40,
  },
});