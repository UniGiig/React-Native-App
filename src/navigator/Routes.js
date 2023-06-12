import { NavigationContainer } from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { useContext } from 'react';
import AuthScreen from '../screens/auth/AuthScreen'
import LoginScreen from '../screens/auth/LoginScreen'
import RegisterScreen from '../screens/auth/RegisterScreen';
import { StateContext } from '../../StateContext';
import HomeScreen from '../screens/HomeScreen'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import GigsScreen from '../screens/GigsScreen';
import NewPostScreen from '../screens/NewPostScreen';
import InboxScreen from '../screens/InboxScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { navigationRef } from './rootNavigatorRef';
import { Ionicons, FontAwesome5, AntDesign } from '@expo/vector-icons';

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
                <Tab.Navigator initialRouteName='Home' screenOptions={({route}) => {
                    return {
                        tabBarIcon: ({ focused, color, size }) => {
                            console.log('t0')
                            return iconSetup(route, focused, color, size)
                        }
                    }
                }} >
                    <Tab.Screen name="Home" component={HomeScreen} /> 
                    <Tab.Screen name="Gigs" component={GigsScreen} />
                    <Tab.Screen name="Post" component={NewPostScreen} />
                    <Tab.Screen name="Inbox" component={InboxScreen} />
                    <Tab.Screen name="Settings" component={SettingsScreen} />
                </Tab.Navigator>
            )}
        </NavigationContainer>
    );
}

function iconSetup(route, focused, color, size) {
    console.log('t1')
    switch (route.name) {
        case "Home":
            Component = Ionicons
            icon = "home"
            break;
        case "Gigs":
            Component = FontAwesome5
            icon = "tasks"
            break;
        case "Post":
            Component = AntDesign
            icon = "pluscircle"
            break;
        case "Inbox":
            Component = FontAwesome5
            icon = "inbox"
            break;
        case "Settings":
            Component = Ionicons
            icon = "settings"
            break;
        default:
            icon = focused ? "" : ""
    }
    console.log(route.name)
    console.log(icon)
    return <Component name={icon} size={size} color={color} />
}