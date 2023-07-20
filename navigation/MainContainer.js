// main color: #EE4C37

import * as React from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppSplashScreen from './screens/AppSplashScreen.js';
import WhoAreYouScreen from './screens/WhoAreYouScreen.js';

import StudentLogin from './screens/StudentLogin.js';
import StudentSignUp from './screens/StudentSignUp.js';
import StudentSignUp2 from './screens/StudentSignUp2.js';
import StudentHomePage from './screens/StudentHomePage.js';

import ClientLogin from './screens/ClientLogin.js';
import ClientSignUp from './screens/ClientSignUp.js';
import ClientSignUp2 from './screens/ClientSignUp2.js';
import ClientHomePage from './screens/ClientHomePage.js';

import UserChat from './screens/UserChat.js';

const Stack = createNativeStackNavigator();

function MainContainer() {
  return (
    <SafeAreaProvider>
      {/* <NavigationContainer theme={{...DefaultTheme, colors: { ...DefaultTheme.colors, background: 'white' }}}>
        <Stack.Navigator>
          <Stack.Screen name="SplashScreen" component={AppSplashScreen} options={{ headerShown: false }} />
          <Stack.Screen name="WhoAreYouScreen" component={WhoAreYouScreen} options={{ headerShown: false }} />
          <Stack.Screen name="StudentLogin" component={StudentLogin} options={{ headerShown: false }} />
          <Stack.Screen name="StudentSignUp" component={StudentSignUp} options={{ headerShown: false }} />
          <Stack.Screen name="StudentSignUp2" component={StudentSignUp2} options={{ headerShown: false }} />
          <Stack.Screen name="StudentHomePage" component={StudentHomePage} options={{ headerShown: false }} />
          <Stack.Screen name="ClientLogin" component={ClientLogin} options={{ headerShown: false }} />
          <Stack.Screen name="ClientSignUp" component={ClientSignUp} options={{ headerShown: false }} />
          <Stack.Screen name="ClientSignUp2" component={ClientSignUp2} options={{ headerShown: false }} />
          <Stack.Screen name="ClientHomePage" component={ClientHomePage} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer> */}
      <UserChat />
    </SafeAreaProvider>
  );
}

export default MainContainer;