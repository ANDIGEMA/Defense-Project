import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RecyclerStackParamList } from '../../types/route';

import RecyclerTabs from '../BottomTabs/RecyclerTabs';
import LeaderBoardScreen from '../../screens/shared/LeadBoard/LeaderboardScreen';
import HistoryTopTabs from '../app/HistoryTopTabs';
import PickupTasks from '../../screens/collector/pickupTasks';
import QRVerification from '../app/QRVerification';
import Report from '../../screens/shared/Report/report';
import EcoHubTopTabs from '../app/EcoHubTopTabs';
import { PickupRequestCard } from '../../components';
import pickupCollection from '../../screens/collector/pickupCollection';
import RequestPickup from '../../screens/WasteProducer/RequestPickup';
import ShopTopTabs from '../app/shopTopTabs';
import NotificationTopTabs from '../app/notificationTopTabs';

// ✅ Create stack
const Stack = createNativeStackNavigator<RecyclerStackParamList>();

export default function RecyclerStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      <Stack.Screen
        name="RecyclerTabs"
        component={RecyclerTabs}
      />

      <Stack.Screen
        name="EcoHub"
        component={EcoHubTopTabs}
      />
 
      <Stack.Screen
        name="History"
        component={HistoryTopTabs}
      />

      <Stack.Screen
        name="PickUp"
        component={RequestPickup}
      />

      <Stack.Screen
        name="Board"
        component={LeaderBoardScreen}
      />

      <Stack.Screen
        name="Report"
        component={Report}
      />

      <Stack.Screen
        name="Scan"
        component={QRVerification}
      />

      <Stack.Screen
        name="SeeAll"
        component={ShopTopTabs}
      />
      <Stack.Screen
        name="Notifications"
        component={NotificationTopTabs}
      />
    </Stack.Navigator>
  );
}
