import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import HomeScreen from "./src/HomeScreen"
import JobPosting from "./src/JobPosting"
import HireNow from './src/HireNow'
import ViewJob from './src/ViewJob'
import InboxScreen from './src/InboxScreen'
import MyGigs from './src/MyGigs';
import MyGigsApplied from './src/MyGigsApplied';
import ViewJobClient from './src/ViewJobClient';
import MyGigsPassed from './src/MyGigsPassed';
import ProfileScreen from './src/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <NavigationContainer theme={{...DefaultTheme, colors: { ...DefaultTheme.colors, background: 'white' }}}>
        <Stack.Navigator>
          <Stack.Screen name="MyGigs" component={MyGigs} options={{ headerShown: false }} />
          <Stack.Screen name="MyGigsApplied" component={MyGigsApplied} options={{ headerShown: false }} />
          <Stack.Screen name="MyGigsPassed" component={MyGigsPassed} options={{ headerShown: false }} />
          <Stack.Screen name="ProfileScreen" component={ProfileScreen} options={{ headerShown: false }} />
          <Stack.Screen name="ViewJob" component={ViewJob} options={{ headerShown: false }} />
          <Stack.Screen name="InboxScreen" component={InboxScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  }
});


