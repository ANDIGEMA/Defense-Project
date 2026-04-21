import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from './auth/AuthNavigator';
import MainStackNavigator from './MainStackNavigator';
import { RootStackParamList } from '../types/route';
import WelcomeScreen from '../screens/authScreens/Welcome';
import OnboardingScreen from '../screens/OnboardingScreens/OnboardingScreen';


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        
        <Stack.Screen name="Auth" component={AuthStack} />
        
        <Stack.Screen name="Main" component={MainStackNavigator} />
      
      </Stack.Navigator>
    </NavigationContainer>
  );
}