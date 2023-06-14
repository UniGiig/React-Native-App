import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useContext } from 'react';
import { StateContext } from '../../StateContext';
import HomeScreen from '../screens/HomeScreen'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import GigsScreen from '../screens/GigsScreen';
import NewPostScreen from '../screens/NewPostScreen';
import InboxScreen from '../screens/InboxScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { Ionicons, FontAwesome5, AntDesign } from '@expo/vector-icons';
import ClientAuthStack from './ClientAuthStack';
import StudentAuthStack from './StudentAuthStack';


const Tab = createBottomTabNavigator();
const TopTobs = createMaterialTopTabNavigator();

export default function Routes() {
    const state = useContext(StateContext)

    return (
        <NavigationContainer>
            {state.stage == 0 ? (
                <TopTobs.Navigator initialRouteName='Student Auth Stack'>
                    <TopTobs.Screen name="Client Auth Stack" component={ClientAuthStack} />
                    <TopTobs.Screen name='Student Auth Stack' component={StudentAuthStack} />
                </TopTobs.Navigator>
            ) : (
                <Tab.Navigator initialRouteName='Home' screenOptions={({route}) => {
                    return {
                        tabBarIcon: ({ focused, color, size }) => {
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
    return <Component name={icon} size={size} color={color} />
}