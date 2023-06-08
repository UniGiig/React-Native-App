import { NavigationContainer } from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { useContext } from 'react';
import AuthScreen from './auth/AuthScreen'
import LoginScreen from './auth/LoginScreen'
import RegisterScreen from './auth/RegisterScreen';
import { StateContext } from '../StateContext';
import HomeScreen from './HomeScreen'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AvailabilityScreen from './AvailabilityScreen';
import ServicesScreen from './ServicesScreen';
import NotificationScreen from './NotificationScreen';
import SettingsScreen from './SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function Routes() {
    const state = useContext(StateContext)

    return (
        <NavigationContainer>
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