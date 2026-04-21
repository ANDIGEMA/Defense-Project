import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import LearnTopTabs from '../app/LearnTopTabs';
import SettingsHome from '../../screens/settings/settingsHome';

import {
  FarmerScreenType,
  sharedScreens,
  TopTabsScreens,
} from '../../types/route';

import { colors, sizes } from '../../config/constants';
import { NavigationContainer } from '@react-navigation/native';
import { s } from 'react-native-size-matters';
import Farmer from '../../screens/farmer/farmer';
import ShopTopTabs from '../app/shopTopTabs';

const Tab = createBottomTabNavigator<FarmerScreenType & sharedScreens & TopTabsScreens>();

export default function FarmerTabs() {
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
          height: s(60), // reduce height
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
          fontSize: s(10), // smaller text
          marginBottom: s(2), // reduce gap between icon & label
        },

        tabBarIconStyle: {
          marginTop: s(2), // bring icon closer to label
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Farmer}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="basket-outline" size={24} color={color} />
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
        component={ShopTopTabs}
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