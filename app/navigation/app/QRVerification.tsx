import React from 'react';
import { StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { QRVerificationTopTabs } from '../../types/route';
import ScanQRCode from '../../screens/shared/QRVerification/ScanQRCode';
import GenerateQRCode from '../../screens/shared/QRVerification/GenerateQRCode';


const Tab = createMaterialTopTabNavigator<QRVerificationTopTabs>();

export default function QRVerification() {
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
        tabBarActiveTintColor: '#00802b',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: {
          backgroundColor: '#fff',
        },
      }}
    >
      <Tab.Screen name="ScanQRCode" component={ScanQRCode} />
      <Tab.Screen name="GenerateQRCode" component={GenerateQRCode} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({});