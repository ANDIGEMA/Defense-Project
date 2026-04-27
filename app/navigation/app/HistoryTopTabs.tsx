import React from 'react';
import { StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import Cancelled from '../../screens/shared/History/Cancelled';
import Completed from '../../screens/shared/History/Completed';
import Pending from '../../screens/shared/History/Pending';
import { HistoryTopTabsParamList } from '../../types/route';


const Tab = createMaterialTopTabNavigator<HistoryTopTabsParamList>();

export default function HistoryTopTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: { fontSize: 13, fontWeight: '600' },
        tabBarIndicatorStyle: { backgroundColor: '#00802b' },
        tabBarActiveTintColor: '#00802b',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: { backgroundColor: '#fff' },
      }}
    >
      <Tab.Screen name="Cancelled" component={Cancelled} />
      <Tab.Screen name="Completed" component={Completed} />
      <Tab.Screen name="Pending" component={Pending} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({});