import React from 'react';
import { StyleSheet, View, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import HomeHeader from '../../components/ui/HomeHeader';
import ButtonCard from '../../components/collector/ButtonCard';
import StatisticsCard from '../../components/collector/StatisticsCard';
import WasteCategories from '../../components/collector/WasteCategories';
import PickupRequestCard from '../../components/collector/PickupRequestCard';
import EarningsCard from '../../components/collector/EarningsCard';
import UserImpactCard from '../../components/WasteProducer/ImpactCard';
import ProducerButtonCard from '../../components/WasteProducer/ProducerButtonCard';
import ActiveCollectorsCard from '../../components/WasteProducer/ActiveCollectorsCard';

export default function ProducersHomeScreen() {
  return (
   
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Header: Profile and Greetings */}
        <HomeHeader />

        {/* 3. Stats*/}
        <UserImpactCard />
        
        {/* 2. Status: Financial overview  */}
        <WasteCategories />



        {/* 4. Actions: Quick Navigation Buttons */}
        <View style={styles.sectionMargin}>
           <ProducerButtonCard />
        </View>

        {/* 6. Active collector */}
        <View style={styles.sectionMargin}>
           <ActiveCollectorsCard />
        </View>
        
      </ScrollView>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Matches your clean, professional aesthetic
  },
  scrollContent: {
    paddingHorizontal: 12,
  },
  sectionMargin: {
    marginTop: 10,
  },
});