import React from 'react';
import { StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { colors } from '../../config/constants';
import FertilizerShop from '../../screens/shared/shop/fertilizerShop';
import RecyclableShop from '../../screens/shared/shop/recyclableShop';
import { ShopTopTabsParamList } from '../../types/route';


// ✅ Type the navigator properly
const Tab = createMaterialTopTabNavigator<ShopTopTabsParamList>();

export default function ShopTopTabs() {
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
      <Tab.Screen name="FertilizerShop" component={FertilizerShop} />
      <Tab.Screen name="RecyclableShop" component={RecyclableShop} />
    </Tab.Navigator>
  
  );
}

const styles = StyleSheet.create({});