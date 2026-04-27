import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LeaderBoardScreen from '../../screens/shared/LeadBoard/LeaderboardScreen';
import JoinUs from '../../screens/shared/Joinus/joinUs';
import HistoryTopTabs from '../app/HistoryTopTabs';
import PickupTasks from '../../screens/collector/pickupTasks';
import QRVerification from '../app/QRVerification';
import Report from '../../screens/shared/Report/report';
import SeeAll from '../../screens/collector/SeeAll';
import FarmerTabs from '../BottomTabs/FarmerTabs';
import { FarmerStackParamList } from '../../types/route';
import SellProducts from '../../screens/farmer/sellProducts';
import viewSales from '../../screens/farmer/viewSales';
import EcoHubHome from '../../screens/shared/EcoHub/ecoHubHome';
import EcoHubTopTabs from '../app/EcoHubTopTabs';
import seeAllListing from '../../screens/farmer/seeAllListing';
import NotificationTopTabs from '../app/notificationTopTabs';

// ✅ Create stack
const Stack = createNativeStackNavigator<FarmerStackParamList>();

export default function FarmerStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      <Stack.Screen
        name="FarmerTabs"
        component={FarmerTabs}
      />

      <Stack.Screen
        name="SellProducts"
        component={SellProducts}
      />

      <Stack.Screen
        name="Report"
        component={Report}
      />

      <Stack.Screen
        name="RequestPickUp"
        component={HistoryTopTabs}
      />

      <Stack.Screen
        name="ViewSales"
        component={viewSales}
      />

      <Stack.Screen
        name="Scan"
        component={QRVerification}
      />

      <Stack.Screen
        name="SeeAll"
        component={SeeAll}
      />

      <Stack.Screen
        name="EcoHub"
        component={EcoHubTopTabs}
      />
 
       <Stack.Screen
        name="Board"
        component={LeaderBoardScreen}
      />



      <Stack.Screen
        name="seeAllListing"
        component={seeAllListing}
      />
      <Stack.Screen
        name="Notifications"
        component={NotificationTopTabs}
      />

    </Stack.Navigator>
  );
}