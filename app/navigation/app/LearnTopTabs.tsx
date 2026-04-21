import React from 'react';
import { StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { EcoHubTopTabScreen, LearnTopTabScreen } from '../../types/route';
import { colors } from '../../config/constants';
import Organic from '../../screens/shared/learn/organic';
import InOrganic from '../../screens/shared/learn/inOrganic';


// ✅ Type the navigator properly
const Tab = createMaterialTopTabNavigator<LearnTopTabScreen>();

export default function LearnTopTabs() {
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
      <Tab.Screen name="Organic" component={Organic} />
      <Tab.Screen name="Inorganic" component={InOrganic} />
    </Tab.Navigator>
  
  );
}

const styles = StyleSheet.create({});