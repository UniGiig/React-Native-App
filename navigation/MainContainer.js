// import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HomeStack from './screens/HomeStack';
import {View} from 'react-native';

// Screens
import HomeScreen from './screens/HomeScreen';
import PostScreen from './screens/PostScreen';
import SettingsScreen from './screens/SettingsScreen';
import InboxScreen from './screens/InboxScreen';
import {useSafeAreaInsets } from 'react-native-safe-area-context';


//Screen names
const homeName = "Home Stack";
const postName = "Gigs";
const settingsName = "Post";
const InboxName = "Details";

const Tab = createBottomTabNavigator();

function MainContainer() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{marginTop:insets.top,flex: 1}}>
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName={homeName}
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            let rn = route.name;

            if (rn === homeName) {
              iconName = focused ? 'home' : 'home-outline';

            } else if (rn === postName) {
              iconName = focused ? 'list' : 'list-outline';

            } else if (rn === settingsName) {
              iconName = focused ? 'settings' : 'settings-outline';
            }else if(rn == InboxName){
              iconName = focused ? 'mail': 'mail-open-outline';
            }

            // You can return any component that you like here!
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
        tabBarOptions={{
          activeTintColor: 'tomato',
          inactiveTintColor: 'grey',
          labelStyle: { paddingBottom: 10, fontSize: 10 },
          style: { padding: 10, height: 70}
        }}
        >

        <Tab.Screen name={homeName} component={HomeStack} options={{
          headerShown: false
        }} />
        <Tab.Screen name={postName} component={PostScreen} />
        <Tab.Screen name={settingsName} component={SettingsScreen} />
        <Tab.Screen name={InboxName} component={InboxScreen} options={{
          headerShown: false
        }} />


      </Tab.Navigator>
    </NavigationContainer>
    </View>
  );
}

export default MainContainer;