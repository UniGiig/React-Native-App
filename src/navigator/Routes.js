import { NavigationContainer, getFocusedRouteNameFromRoute, useNavigationContainerRef } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useReduxDevToolsExtension } from "@react-navigation/devtools"
import { useCallback, useContext, useEffect, useRef } from 'react';
import { StateContext } from '../../StateContext';
import HomeScreen from '../screens/HomeScreen'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import GigsScreen from '../screens/GigsScreen';
import NewPostScreen from '../screens/client/NewPostScreen';
import InboxScreen from '../screens/InboxScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { Ionicons, FontAwesome5, AntDesign } from '@expo/vector-icons';
import ClientAuthStack from './ClientAuthStack';
import StudentAuthStack from './StudentAuthStack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import StudentHomeStack from '../screens/student/StudentHomeStack';
import StudentInboxStack from '../screens/student/StudentInboxStack';
import ClientHomeStack from '../screens/client/ClientHomeStack'
import { View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { connect, useSelector } from 'react-redux';

const Tab = createBottomTabNavigator();
const TopTobs = createMaterialTopTabNavigator();

SplashScreen.preventAutoHideAsync()

export default function Routes() {
    // const state = useContext(StateContext)
    const insets = useSafeAreaInsets()

    const loggedIn = useSelector(state => state.auth.isLogin)
    const isClient = useSelector(state => state.auth.isClient)

    const navigationRef = useNavigationContainerRef()
    const routeNameRef = useRef()

    // useReduxDevToolsExtension(ref)
    
    // Fonts
    const [fontsLoaded, error] = useFonts({
        'Poppins': require('../../assets/Poppins-Regular.ttf'),
      });

    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded) {
            await SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    useEffect(() => {
        if (error) {
            console.error(error)
        }
    }, [error])

    if (!fontsLoaded) {
        return null;
    }

    return (
        <View style={{flex: 1}} onLayout={onLayoutRootView}>
            <NavigationContainer 
                ref={navigationRef} 
                onReady={() => {
                    routeNameRef.current = navigationRef.getCurrentRoute().name;
                }}
                onStateChange={async () => {
                    const previousRouteName = routeNameRef.current;
                    const currentRouteName = navigationRef.getCurrentRoute().name;
                    const trackScreenView = () => {
                      // Your implementation of analytics goes here!
                    };
            
                    if (previousRouteName !== currentRouteName) {
                        // Save the current route name for later comparison
                        routeNameRef.current = currentRouteName;
                        
                        // Replace the line below to add the tracker from a mobile analytics SDK
                        await trackScreenView(currentRouteName);
                    }
                }}>
                {!loggedIn ? (
                    <TopTobs.Navigator initialRouteName='Student Auth Stack' style={{marginTop: insets.top}}>
                        <TopTobs.Screen name="Client Auth Stack" component={ClientAuthStack} 
                            options={({ route }) => {
                                tabBarStyle = tabBarStyleSetup(route)

                                return {
                                    tabBarStyle,
                                    title: "Client"
                                }
                            }}
                        />
                        <TopTobs.Screen name='Student Auth Stack' component={StudentAuthStack} 
                            options={({ route }) => {
                                tabBarStyle = tabBarStyleSetup(route)

                                return {
                                    tabBarStyle,
                                    title: "Student"
                                }
                            }}
                        />
                    </TopTobs.Navigator>
                ) : (!isClient ? (
                        <Tab.Navigator initialRouteName='Home Stack' screenOptions={({route}) => {
                                return {
                                    tabBarIcon: ({ focused, color, size }) => {
                                        return iconSetup(route, focused, color, size)
                                    }
                                }
                            }} >
                            <Tab.Screen name="Home Stack" component={StudentHomeStack} options={{
                                title: "Home",
                                headerShown: false
                            }} /> 
                            <Tab.Screen name="Gigs" component={HomeScreen} />
                            <Tab.Screen name="Inbox Stack" component={StudentInboxStack} options={{
                                title: "Inbox",
                                headerShown: false
                            }}/>
                            <Tab.Screen name="Settings" component={SettingsScreen} />
                        </Tab.Navigator>
                    ) : (
                        <Tab.Navigator initialRouteName='Home Stack' screenOptions={({route}) => {
                                return {
                                    tabBarIcon: ({ focused, color, size }) => {
                                        return iconSetup(route, focused, color, size)
                                    }
                                }
                            }} >
                            <Tab.Screen name="Home Stack" component={ClientHomeStack} options={{
                                title: 'Home',
                                headerShown: false
                            }} /> 
                            <Tab.Screen name="Gigs" component={GigsScreen} />
                            <Tab.Screen name="Post" component={ClientHomeStack} options={{
                                headerShown: false
                            }} />
                            <Tab.Screen name="Inbox" component={InboxScreen} />
                            <Tab.Screen name="Settings" component={SettingsScreen} />
                        </Tab.Navigator>
                    )
                )}
            </NavigationContainer>
        </View>
    );
}

function iconSetup(route, focused, color, size) {
    switch (route.name) {
        case "Home":
        case "Home Stack":
            Component = Ionicons
            icon = "home"
            break;
        case "Gigs":
            Component = FontAwesome5
            icon = "tasks"
            break;
        case "Inbox":
        case "Inbox Stack":
            Component = FontAwesome5
            icon = "inbox"
            break;
        case "Settings":
            Component = Ionicons
            icon = "settings"
            break;
        case "Post":
            Component = AntDesign
            icon = "pluscircle"
            break;
        default:
            Component = Ionicons
            icon = "settings"
    }
    return <Component name={icon} size={size} color={color} />
}

function tabBarStyleSetup(route) {
    const focusedRouteName = getFocusedRouteNameFromRoute(route);

    // If the focused route name doesn't exist, it means that we are on the original 
    if (!focusedRouteName || focusedRouteName === 'Auth') {
        return { display: 'flex' };
    }

    return { display: 'none' };
}