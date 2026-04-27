import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from 'react-native-size-matters';

import { colors } from '../../config/constants';
import CollectorHomeScreen from '../../screens/collector/CollectorHomeScreen';
import LearnTopTabs from '../app/LearnTopTabs';
import EcoHubTopTabs from '../app/EcoHubTopTabs';
import SettingsHome from '../../screens/settings/settingsHome';

import { CollectorTabParamList } from '../../types/route';

const Tab = createBottomTabNavigator<CollectorTabParamList>();

export default function CollectorTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.backgroundListing,
        tabBarInactiveTintColor: colors.backgroundMintLight,

        tabBarStyle: {
          backgroundColor: colors.secondary,
          height: s(60),
          width: '95%',
          paddingHorizontal: s(20),
          marginHorizontal: s(10),
          paddingBottom: s(25),
          borderRadius: s(25),
          marginBottom: s(10),
        },

        tabBarItemStyle: {
          paddingVertical: 1,
        },

        tabBarLabelStyle: {
          fontSize: s(10),
          marginBottom: s(2),
        },

        tabBarIconStyle: {
          marginTop: s(2),
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={CollectorHomeScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="car-sport-outline" size={24} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Learn"
        component={LearnTopTabs}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="book-outline" size={24} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="EcoHub"
        component={EcoHubTopTabs}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="cart-outline" size={24} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsHome}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="settings-outline" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}