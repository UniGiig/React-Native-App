// import { View, Text, StyleSheet } from 'react-native';
// import BottomSheet from '@gorhom/bottom-sheet';

// import { GestureHandlerRootView } from 'react-native-gesture-handler';
// import * as React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// // Screens
// import NotificationsScreen from './screens/notifications.js';

// //Screen names
// const homeName = "Home";
// const detailsName = "Gigs";
// const settingsName = "Post";
// const InboxName = "Inbox";

// const Tab = createBottomTabNavigator();

// function MainContainer() {
//   return (
//     <GestureHandlerRootView style={{ flex: 1 }}>
//       <HomeScreen />
//     </GestureHandlerRootView>
//   );
  // const bottomSheetRef = React.useRef<BottomSheet>(null);
  // const snapPoints = React.useMemo(() => ['25%', '50%'], []);
  // const handleSheetChanges = React.useCallback((index) => {
  //   console.log('handleSheetChanges', index);
  // }, []);
  // return (
  //   <View style={styles.container}>
  //     <BottomSheet
  //       ref={bottomSheetRef}
  //       index={1}
  //       snapPoints={snapPoints}
  //       onChange={handleSheetChanges}
  //     >
  //       <View style={styles.contentContainer}>
  //         <Text>Awesome 🎉</Text>
  //       </View>
  //     </BottomSheet>
  //   </View>
  // );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 24,
//     backgroundColor: 'grey',
//   },
//   contentContainer: {
//     flex: 1,
//     alignItems: 'center',
//   },
// });

// export default MainContainer;
// import * as React from 'react';
// import { StyleSheet, Text, View, Button } from 'react-native';
// import Animated from 'react-native-reanimated';
// import BottomSheet from 'reanimated-bottom-sheet';

// function MainContainer() {
//   const renderContent = () => (
//     <View
//       style={{
//         backgroundColor: 'white',
//         padding: 16,
//         height: 450,
//       }}
//     >
//       <VerifyPhoneNumber />
//     </View>
//   );

//   const sheetRef = React.useRef(null);

//   return (
//     <NotificationsScreen />
//     // <GestureHandlerRootView style={{ flex: 1 }}>
//     //   <View
//     //     style={{
//     //       flex: 1,
//     //       alignItems: 'center',
//     //       justifyContent: 'center',
//     //     }}
//     //   >
//     //     <Button
//     //       title="Open Bottom Sheet"
//     //       onPress={() => sheetRef.current.snapTo(0)}
//     //     />
//     //   </View>
//     //   <BottomSheet
//     //     ref={sheetRef}
//     //     snapPoints={[650, 300, 0]}
//     //     borderRadius={10}
//     //     renderContent={renderContent}
//     //   />
//     // </GestureHandlerRootView>
//   );
// }

// export default MainContainer;

// import React from 'react';
// import { ScrollView, Text, StyleSheet } from 'react-native';
// import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
// import Constants from 'expo-constants';
// import { v4 as uuidv4 } from 'uuid';

// import HomeScreen from './screens/HomeScreen.js';
// const sessiontoken = uuidv4();

// function MainContainer() {
//   return (
//     // <ScrollView style={{borderColor: "black", borderWidth: 1, paddingTop: Constants.statusBarHeight + 10}} keyboardShouldPersistTaps="handled">
//     //   <GooglePlacesAutocomplete
//     //     placeholder="Search"
//     //     enablePoweredByContainer={false}
//     //     query={{
//     //       key: 'AIzaSyAs7fOivQeVLBR5tYjM_3VIMq9p9k0nqSo',
//     //       language: 'en',
//     //       sessiontoken
//     //     }}
//     //     onPress={(data, details = null) => console.log(data)}
//     //   />
//     // </ScrollView>
//     <HomeScreen />
//   );
// };

// export default MainContainer;

import { NativeModules } from 'react-native';

// NativeModules.DevSettings.setHotLoadingEnabled(false);

import * as React from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AppSplashScreen from './screens/AppSplashScreen.js';
import WhoAreYouScreen from './screens/WhoAreYouScreen.js';
import StudentLogin from './screens/StudentLogin.js';
import StudentSignUp from './screens/StudentSignUp.js';
import StudentSignUp2 from './screens/StudentSignUp2.js';
import StudentHomePage from './screens/StudentHomePage.js';

import HomeScreen from './screens/HomeScreen.js';

import { enableScreens } from 'react-native-screens'

enableScreens(false);

const Stack = createNativeStackNavigator();

function MainContainer() {
  return (
    <NavigationContainer theme={{...DefaultTheme, colors: { ...DefaultTheme.colors, background: 'white' }}}>
      <Stack.Navigator>
        <Stack.Screen name="SplashScreen" component={AppSplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="WhoAreYouScreen" component={WhoAreYouScreen} options={{ headerShown: false }} />
        <Stack.Screen name="StudentLogin" component={StudentLogin} options={{ headerShown: false }} />
        <Stack.Screen name="StudentSignUp" component={StudentSignUp} options={{ headerShown: false }} />
        <Stack.Screen name="StudentSignUp2" component={StudentSignUp2} options={{ headerShown: false }} />
        <Stack.Screen name="StudentHomePage" component={StudentHomePage} options={{ headerShown: false }} />
        <Stack.Screen name="ClientLogin" component={HomeScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default MainContainer;