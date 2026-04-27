import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CollectorStack from './Role/collectorStack';
import ProducerStack from './Role/producerStack';
import FarmerStack from './Role/farmerStack';
import RecyclerStack from './Role/recyclerStack';
import { RootStackParamList, MainStackParamList } from '../types/route';


import { colors } from '../config/constants';

// ✅ Correct stack type
const Stack = createNativeStackNavigator<MainStackParamList>();

// ✅ Proper typing
type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

export default function MainStackNavigator({ route }: Props) {
  const { role } = route.params;

  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        contentStyle: { backgroundColor: colors.background }
      }}
    >

      {role === 'Collector' && (
        <Stack.Screen
          name="Collector"
          component={CollectorStack}
        />
      )}

      {role === 'Producer' && (
        <Stack.Screen
          name="Producer"
          component={ProducerStack}
        />
      )}

      {role === 'Farmer' && (
        <Stack.Screen
          name="Farmer"
          component={FarmerStack}
        />
      )}

      {role === 'Recycler' && (
        <Stack.Screen
          name="Recycler"
          component={RecyclerStack}
        />
      )}

    </Stack.Navigator>
  );
}