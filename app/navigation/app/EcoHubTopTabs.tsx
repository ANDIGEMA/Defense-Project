import React from 'react';
import { StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { EcoHubTopTabScreen } from '../../types/route';
import Awards from '../../screens/shared/EcoHub/Awards';
import Events from '../../screens/shared/EcoHub/Events';
import Trainings from '../../screens/shared/EcoHub/Trainings';
import { colors } from '../../config/constants';



// ✅ Type the navigator properly
const Tab = createMaterialTopTabNavigator<EcoHubTopTabScreen>();

export default function EcoHubTopTabs() {
  return (

    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: '600',
        },
        tabBarIndicatorStyle: {
          backgroundColor: '#00802b',
          height: 3,
        },
        tabBarActiveTintColor: colors.textMedium,
        tabBarInactiveTintColor: colors.secondary,
        tabBarStyle: {
          backgroundColor: '#fff',
        },
      }}
    >
      <Tab.Screen name="Awards" component={Awards} />
      <Tab.Screen name="Events" component={Events} />
      <Tab.Screen name="Trainings" component={Trainings} />
    </Tab.Navigator>

  );
}

const styles = StyleSheet.create({});