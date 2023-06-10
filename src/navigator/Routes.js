import { NavigationContainer } from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { useContext } from 'react';
import AuthScreen from '../screens/auth/AuthScreen'
import LoginScreen from '../screens/auth/LoginScreen'
import RegisterScreen from '../screens/auth/RegisterScreen';
import { StateContext } from '../../StateContext';
import HomeScreen from '../screens/HomeScreen'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AvailabilityScreen from '../screens/AvailabilityScreen';
import ServicesScreen from '../screens/ServicesScreen';
import NotificationScreen from '../screens/NotificationScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { MainRoutes } from './mainRoutes';
import { navigationRef } from './rootNavigatorRef';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function Routes() {
    const state = useContext(StateContext)

    return (
        <NavigationContainer ref={navigationRef}>
            {!state.user ? (
                <Stack.Navigator initialRouteName="Auth">
                    <Stack.Screen
                        name="Auth"
                        component={AuthScreen}
                        options={{
                            title: "Home"
                        }}
                    />
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                </Stack.Navigator>
            ) : (
                <Tab.Navigator initialRouteName='Home' >
                    <Tab.Screen name="Home" component={HomeScreen} /> 
                    <Tab.Screen name="Services" component={ServicesScreen} />
                    <Tab.Screen name="Availability" component={AvailabilityScreen} />
                    <Tab.Screen name="Notification" component={NotificationScreen} />
                    <Tab.Screen name="Settings" component={SettingsScreen} />
                </Tab.Navigator>
            )}
        </NavigationContainer>
    );
}