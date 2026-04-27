import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CollectorStackParamList } from '../../types/route';

import CollectorTabs from '../BottomTabs/CollectorTabs';
import LeaderBoardScreen from '../../screens/shared/LeadBoard/LeaderboardScreen';
import JoinUs from '../../screens/shared/Joinus/joinUs';
import HistoryTopTabs from '../app/HistoryTopTabs';
import PickupTasks from '../../screens/collector/pickupTasks';
import QRVerification from '../app/QRVerification';
import Report from '../../screens/shared/Report/report';
import SeeAll from '../../screens/collector/SeeAll';
import NotificationTopTabs from '../app/notificationTopTabs';

// ✅ Create stack
const Stack = createNativeStackNavigator<CollectorStackParamList>();

export default function CollectorStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      <Stack.Screen
        name="CollectorTabs"
        component={CollectorTabs}
      />

      <Stack.Screen
        name="LeaderBoard"
        component={LeaderBoardScreen}
      />

      <Stack.Screen
        name="JoinUs"
        component={JoinUs}
      />

      <Stack.Screen
        name="History"
        component={HistoryTopTabs}
      />

      <Stack.Screen
        name="PickUp"
        component={PickupTasks}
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
        name="Notifications"
        component={NotificationTopTabs}
      />

    </Stack.Navigator>
  );
}