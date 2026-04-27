import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProducerStackParamList } from '../../types/route';
import ProducerTabs from '../BottomTabs/ProducerTabs';
import LeaderBoardScreen from '../../screens/shared/LeadBoard/LeaderboardScreen';
import JoinUs from '../../screens/shared/Joinus/joinUs';
import HistoryTopTabs from '../app/HistoryTopTabs';
import QRVerification from '../app/QRVerification';
import Report from '../../screens/shared/Report/report';
import SeeAll from '../../screens/collector/SeeAll';
import RequestPickup from '../../screens/WasteProducer/RequestPickup';
import seeAllListing from '../../screens/farmer/seeAllListing';
import CollectorMapView from '../../screens/collector/collectorMapView';
import EcoHubTopTabs from '../app/EcoHubTopTabs';
import NotificationTopTabs from '../app/notificationTopTabs';

// ✅ Create stack
const Stack = createNativeStackNavigator<ProducerStackParamList>();

export default function ProducerStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      <Stack.Screen
        name="ProducerTabs"
        component={ProducerTabs}
      />

      <Stack.Screen
        name="History"
        component={HistoryTopTabs}
      />

      <Stack.Screen
        name="JoinUs"
        component={JoinUs}
      />

      <Stack.Screen
        name="RequestPickup"
        component={RequestPickup}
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
        name="Report"
        component={Report}
      />
      <Stack.Screen
        name="Schedule"
        component={RequestPickup}
      />
         <Stack.Screen
        name="Board"
        component={LeaderBoardScreen}
      />
   
      <Stack.Screen
        name="EcoHub"
        component={EcoHubTopTabs}
      />

      <Stack.Screen
        name="Notifications"
        component={NotificationTopTabs}
      />
    </Stack.Navigator>
  );
}
