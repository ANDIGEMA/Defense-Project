import React from 'react';
import { StyleSheet, View, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import HomeHeader from '../../components/ui/HomeHeader';
import ButtonCard from '../../components/collector/ButtonCard';
import WasteCategories from '../../components/collector/WasteCategories';
import PickupRequestCard from '../../components/collector/PickupRequestCard';
import FarmerImpactCard from '../../components/Farmer/FarmerImpactCard';
import FarmerButtonGrid from '../../components/Farmer/FarmerButtonCard';
import MyListings from '../../components/Farmer/MyListings';

export default function Farmer() {
  return (
    <View style={styles.containerTop}>
      <View style={styles.HomeHeader}>
        {/* 1. Header: Profile and Greetings */}
        <HomeHeader/>
      </View>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 3. Stats*/}
        <FarmerImpactCard />

        {/* 4. Actions: Quick Navigation Buttons */}
        <View style={styles.sectionMargin}>
           <FarmerButtonGrid />
        </View>

        {/* 5. Categories: Horizontal Waste Icons */}
        <WasteCategories />

        {/* 6. Tasks: Specific requests near Bonapriso */}
        <View style={styles.sectionMargin}>
           <MyListings />
        </View>
        
      </ScrollView>
    </View>

  
  );
}

const styles = StyleSheet.create({
  containerTop:{
    marginBottom: 40,
  },
  HomeHeader:{
   paddingHorizontal: 10,
   
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Matches your clean, professional aesthetic
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 20, // Extra space at the bottom for better scrolling feel
  },
  sectionMargin: {
    marginTop: 10,
  },
});