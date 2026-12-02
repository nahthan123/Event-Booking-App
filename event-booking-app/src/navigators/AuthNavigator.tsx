import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'
import LoginScreen from '../screens/auth/LoginScreen'
import SignUpScreen from '../screens/auth/SignUpScreen'
import OnboardingScreen from '../screens/auth/OnboardingScreen'
import ResetPasswordScreen from '../screens/auth/ResetPasswordScreen'
import VerificationScreen from '../screens/auth/VerificationScreen'
import Mainnavigator from './Mainnavigator'

const AuthNavigator = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator id={undefined} screenOptions={{headerShown: false}}>
        <Stack.Screen name='OnboardingScreen' component={OnboardingScreen} />
        <Stack.Screen name='LoginScreen' component={LoginScreen} />
        <Stack.Screen name='SignUpScreen' component={SignUpScreen} />
        <Stack.Screen name='ResetPasswordScreen' component={ResetPasswordScreen} />
        <Stack.Screen name='VerificationScreen' component={VerificationScreen} />
        <Stack.Screen name='DrawerNavigator' component={Mainnavigator} />
    </Stack.Navigator>
  )
}

export default AuthNavigator
