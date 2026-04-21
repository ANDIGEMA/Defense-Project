import React from 'react';
import { StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { EcoHubTopTabScreen, NotificationTopTabsScreen } from '../../types/route';
import { colors } from '../../config/constants';
import Activity from '../../screens/shared/notification/activity';
import Alerts from '../../screens/shared/notification/alerts';
import Earnings from '../../screens/shared/notification/earnings';
import Updates from '../../screens/shared/notification/updates';
import { NavigationContainer } from '@react-navigation/native';



// ✅ Type the navigator properly
const Tab = createMaterialTopTabNavigator<NotificationTopTabsScreen>();

export default function NotificationTopTabs() {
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
      <Tab.Screen name="Activity" component={Activity} />
      <Tab.Screen name="Alerts" component={Alerts} />
      <Tab.Screen name="Earning" component={Earnings} />
      <Tab.Screen name="updates" component={Updates} />
    </Tab.Navigator>

  );
}

const styles = StyleSheet.create({});