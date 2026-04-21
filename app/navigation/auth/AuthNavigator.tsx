import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SignUp from '../../screens/authScreens/Signup';
import ForgotEmail from '../../screens/authScreens/forgotEmail';
import ForgotPassword from '../../screens/authScreens/forgotPassword';
import OTPScreen from '../../screens/authScreens/OTPScreen';
import SignIn from '../../screens/authScreens/SignIn';


import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthScreenTypes, RootStackParamList } from '../../types/route';


const Stack = createNativeStackNavigator<AuthScreenTypes>();


type Props = NativeStackScreenProps<RootStackParamList, 'Auth'>;

export default function AuthStack({ route }: Props) {
  const { role } = route.params;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      <Stack.Screen name="SignIn">
        {(props) => <SignIn {...props} role={role} />}
      </Stack.Screen>

      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="ForgotEmail" component={ForgotEmail} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="OTPScreen" component={OTPScreen} />

    </Stack.Navigator>
  );
}