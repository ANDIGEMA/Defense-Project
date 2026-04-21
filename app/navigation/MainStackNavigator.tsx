import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Role, BottomTabs, RootStackParamList } from '../types/route';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CollectorTabs from './BottomTabs/CollectorTabs';
import ProducerTabs from './BottomTabs/ProducerTabs';
import FarmerTabs from './BottomTabs/FarmerTabs';
import RecyclerTabs from './BottomTabs/RecyclerTabs';



const Stack = createNativeStackNavigator<BottomTabs>();

// ✅ Proper typing using RootStack
type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

export default function MainStackNavigator({ route }: Props) {
  const { role } = route.params;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>

      {role === 'Collector' && (
        <Stack.Screen
          name="CollectorTabs"
          component={CollectorTabs}
        />
      )}

      {role === 'Producer' && (
        <Stack.Screen
          name="ProducerTabs"
          component={ProducerTabs}
        />
      )}

      {role === 'Farmer' && (
        <Stack.Screen
          name="FarmerTabs"
          component={FarmerTabs}
        />
      )}

      {role === 'Recycler' && (
        <Stack.Screen
          name="RecyclerTabs"
          component={RecyclerTabs}
        />
      )}
    </Stack.Navigator>
  );
}