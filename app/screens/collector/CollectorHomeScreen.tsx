import React from 'react';
import { StyleSheet, View, ScrollView, Text} from 'react-native';
import HomeHeader from '../../components/ui/HomeHeader';
import ButtonCard from '../../components/collector/ButtonCard';
import StatisticsCard from '../../components/collector/StatisticsCard';
import WasteCategories from '../../components/collector/WasteCategories';
import PickupRequestCard from '../../components/collector/PickupRequestCard';
import EarningsCard from '../../components/collector/EarningsCard';
import Visa from '../../assets/icons/visa';
import { sizes } from '../../config/constants';


export default function CollectorHomeScreen() {
  return (
      <View style={styles.wrapper}>
        {/* 1. Header: Profile and Greetings */}
        <View style={styles.HomeHeader}>
          <HomeHeader />
        </View>
       
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}      
      >


        {/* 3. Stats*/}
        <StatisticsCard />
        
        {/* 2. Status: Financial overview  */}
        <EarningsCard />



        {/* 4. Actions: Quick Navigation Buttons */}
        <View style={styles.sectionMargin}>
           <ButtonCard />
        </View>

        {/* 5. Categories: Horizontal Waste Icons */}
        <WasteCategories />

        {/* 6. Tasks: Specific requests near Bonapriso */}
        <View style={styles.sectionMargin}>
           <PickupRequestCard />
        </View> 
       
      </ScrollView>
      </View>

  
  );
}

const styles = StyleSheet.create({
  wrapper:{
   marginBottom: 60,
  },
  HomeHeader:{
    paddingHorizontal: 20,
  },
  container: {
    backgroundColor: '#FFFFFF', // Matches your clean, professional aesthetic
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 10, // Extra space at the bottom for better scrolling feel
    
  },
  sectionMargin: {
    marginTop: 10,
  },

});