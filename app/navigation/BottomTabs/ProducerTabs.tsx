import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

import CollectorHomeScreen from '../../screens/collector/CollectorHomeScreen';
import LearnTopTabs from '../app/LearnTopTabs';
import ShopHome from '../../screens/collector/shop/shopHome';
import SettingsHome from '../../screens/settings/settingsHome';

import {
  ProducerScreenType,
  sharedScreens,
  TopTabsScreens,
} from '../../types/route';

import { colors, sizes } from '../../config/constants';
import { NavigationContainer } from '@react-navigation/native';
import { s } from 'react-native-size-matters';
import ProducersHomeScreen from '../../screens/WasteProducer/ProducersHomeScreen';

const Tab = createBottomTabNavigator<ProducerScreenType & sharedScreens & TopTabsScreens>();

export default function ProducerTabs() {
  return (
    <NavigationContainer>
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.backgroundListing,
        tabBarInactiveTintColor: colors.backgroundMintLight,

        // ✅ MAIN FIX (reduce height & spacing)
        tabBarStyle: {
          backgroundColor: colors.secondary,
          height: 60, // reduce height
          width: '95%',
          paddingHorizontal: s(20),
          marginHorizontal: s(10),
          paddingBottom: s(25),
          borderRadius: s(25),
          marginBottom: s(10),
        },

        tabBarItemStyle: {
          paddingVertical: 1, // reduce item spacing
        },

        tabBarLabelStyle: {
          fontSize: 10, // smaller text
          marginBottom: 2, // reduce gap between icon & label
        },

        tabBarIconStyle: {
          marginTop: 2, // bring icon closer to label
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={ProducersHomeScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="archive-outline" size={24} color={color} />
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
        name="Shop"
        component={ShopHome}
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
    </NavigationContainer>
  );
}