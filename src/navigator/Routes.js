import {
    DarkTheme,
    DefaultTheme,
    NavigationContainer,
    getFocusedRouteNameFromRoute,
    useNavigationContainerRef,
} from "@react-navigation/native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { useReduxDevToolsExtension } from "@react-navigation/devtools";
import { useCallback, useEffect, useRef } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ClientInboxStack from "../screens/client/inbox/InboxStack";
import { Ionicons, FontAwesome5, AntDesign } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import StudentHomeStack from "../screens/student/StudentHomeStack";
import StudentInboxStack from "../screens/student/StudentInboxStack";
import ClientPostStack from "../screens/client/post/ClientPostStack";
import { SafeAreaView, StatusBar, View, useColorScheme } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { useSelector } from "react-redux";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthScreen from "../screens/auth/AuthScreen";
import ClientAuthScreen from "../screens/auth/client/PhoneNumberScreen";
import RegisterScreen from "../screens/auth/student/RegisterScreen";
import LoginScreen from "../screens/auth/student/LoginScreen";
import ClientSignUp1Screen from "../screens/auth/client/SignUp2Screen";
import StudentSignUp1Screen from "../screens/auth/student/SignUp2Screen";
import ClientMyGigsStack from "../screens/client/ClientMyGigsStack";
import ClientHomeStack from "../screens/client/ClientHomeStack";
import StudentMyGigsStack from "../screens/student/MyGigsStack";
import SettingsStack from "../screens/settings/SettingsStack";
import { createStackNavigator } from "@react-navigation/stack";
import { colors } from "../constants/colors";
import { isDevice } from "expo-device";
import analytics from "@react-native-firebase/analytics";
import { ResetPassword } from "../screens/auth/student/ResetPassword";
import { NewPassword } from "../screens/auth/student/NewPassword";
import FlashMessage, { showMessage } from "react-native-flash-message";
import messaging from "@react-native-firebase/messaging";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const TopTabs = createMaterialTopTabNavigator();
const RootStack = createStackNavigator();
SplashScreen.preventAutoHideAsync();

export default function Routes() {
    const insets = useSafeAreaInsets();

    const loggedIn = useSelector(state => state.auth.isLogin);
    const isClient = useSelector(state => state.auth.isClient);

    const navigationRef = useNavigationContainerRef();
    const routeNameRef = useRef();

    const currentTheme = useColorScheme();

    // useReduxDevToolsExtension(ref)

    // Fonts
    const [fontsLoaded, error] = useFonts({
        Poppins: require("../../assets/Poppins-Regular.ttf"),
        MazzardRegular: require("../../assets/MazzardRegular.otf"),
        MazzardBold1: require("../../assets/MazzardBold1.otf"),
        MazzardBold2: require("../../assets/MazzardBold2.otf"),
        MazzardBold3: require("../../assets/MazzardBold3.otf"),
        PoppinsRegular: require("../../assets/PoppinsRegular.ttf"),
        PoppinsBold: require("../../assets/PoppinsBold.ttf"),
        "Sk-Modernist": require("../../assets/Sk-Modernist-Regular.otf"),
    });

    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded) {
            await SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    useEffect(() => {
        const unsubscribe = messaging().onMessage(async remoteMessage => {
            const newMessage = `${remoteMessage?.notification?.title}`;
            const userId = await AsyncStorage.getItem("userId");

            if (userId === remoteMessage?.data?.userId) {
                return; 
            }
            
            showMessage({
                message: newMessage,
                description: remoteMessage?.notification?.body,
                type: "default",
                backgroundColor: colors.LINEAR_GRADIENT2,
                color: "white",
            });
        });

        return unsubscribe;
    }, []);

    useEffect(() => {
        if (error) {
            console.error(error);
        }
    }, [error]);

    if (!fontsLoaded) {
        return null;
    }

    return (
        <View
            style={{ flex: 1, paddingTop: insets.top }}
            onLayout={onLayoutRootView}
        >
            <StatusBar animated={true} backgroundColor={"#F26647"} />
            <NavigationContainer
                ref={navigationRef}
                onReady={() => {
                    routeNameRef.current = navigationRef.getCurrentRoute().name;
                }}
                onStateChange={async () => {
                    const previousRouteName = routeNameRef.current;
                    const currentRouteName =
                        navigationRef.getCurrentRoute().name;
                    const trackScreenView = async () => {
                        // Your implementation of analytics goes here!
                        await analytics().logScreenView({
                            screen_name: currentRouteName,
                            screen_class: currentRouteName,
                        });
                    };

                    if (previousRouteName !== currentRouteName) {
                        // Save the current route name for later comparison
                        routeNameRef.current = currentRouteName;

                        // Replace the line below to add the tracker from a mobile analytics SDK
                        isDevice && (await trackScreenView(currentRouteName));
                    }
                }}
                theme={currentTheme === "dark" ? DarkTheme : DefaultTheme}
            >
                {!loggedIn ? (
                    <Stack.Navigator
                        screenOptions={{
                            headerTitleStyle: {
                                fontSize: 22,
                            },
                        }}
                    >
                        <Stack.Screen
                            name="Auth Home"
                            component={AuthScreen}
                            options={({ route }) => {
                                return {
                                    headerShown: false,
                                };
                            }}
                        />
                        <Stack.Screen
                            name="Client"
                            component={ClientAuthScreen}
                        />
                        <Stack.Screen
                            name="Client Sign Up 1"
                            component={ClientSignUp1Screen}
                            options={{
                                title: "Welcome to Unigiig",
                            }}
                        />
                        <Stack.Screen
                            name="Student Register"
                            component={RegisterScreen}
                            options={{
                                title: "",
                            }}
                        />
                        <Stack.Screen
                            name="Student Login"
                            options={{
                                title: "",
                            }}
                            component={LoginScreen}
                        />
                        <Stack.Screen
                            name="Reset Password"
                            options={{
                                title: "Reset Password",
                                headerBackTitleVisible: false,
                            }}
                            component={ResetPassword}
                        />
                        <Stack.Screen
                            name="New Password"
                            options={{
                                title: "New Password",
                                headerBackTitleVisible: false,
                            }}
                            component={NewPassword}
                        />
                        <Stack.Screen
                            name="Student Sign Up 1"
                            component={StudentSignUp1Screen}
                            options={{
                                title: "Welcome to Unigiig",
                            }}
                        />
                    </Stack.Navigator>
                ) : !isClient ? (
                    <Tab.Navigator
                        initialRouteName="Home Stack"
                        screenOptions={({ route }) => {
                            return {
                                tabBarIcon: ({ focused, color, size }) => {
                                    return iconSetup(
                                        route,
                                        focused,
                                        color,
                                        size
                                    );
                                },
                            };
                        }}
                    >
                        <Tab.Screen
                            name="Home Stack"
                            component={StudentHomeStack}
                            options={{
                                title: "Home",
                                headerShown: false,
                            }}
                        />
                        <Tab.Screen
                            name="Gigs Stack"
                            component={StudentMyGigsStack}
                            options={{
                                title: "Gigs",
                                headerShown: false,
                            }}
                        />
                        <Tab.Screen
                            name="Inbox Stack"
                            component={StudentInboxStack}
                            options={{
                                title: "Inbox",
                                headerShown: false,
                            }}
                        />
                        <Tab.Screen
                            name="Settings Stack"
                            component={SettingsStack}
                            options={{
                                title: "Settings",
                                headerShown: false,
                            }}
                        />
                    </Tab.Navigator>
                ) : (
                    <Tab.Navigator
                        initialRouteName="Home Stack"
                        screenOptions={({ route }) => ({
                            headerShown: false, // or false, depending on your logic
                            tabBarIcon: ({ focused, color, size }) => {
                                return iconSetup(route, focused, color, size);
                            },
                        })}
                    >
                        <Tab.Screen
                            name="Home Stack"
                            component={ClientHomeStack}
                            options={{
                                title: "Home",
                                headerShown: false,
                            }}
                        />
                        <Tab.Screen
                            name="My Gigs Stack"
                            component={ClientMyGigsStack}
                            options={{
                                headerShown: false,
                                title: "Gigs",
                            }}
                        />
                        <Tab.Screen
                            name="Post Stack"
                            component={ClientPostStack}
                            options={{
                                headerShown: false,
                                title: "Post",
                            }}
                        />
                        <Tab.Screen
                            name="Inbox Stack"
                            component={ClientInboxStack}
                            options={{
                                title: "Inbox",
                                headerShown: false,
                            }}
                        />
                        <Tab.Screen
                            name="Settings Stack"
                            component={SettingsStack}
                            options={{
                                title: "Settings",
                                headerShown: false,
                            }}
                        />
                    </Tab.Navigator>
                )}
            </NavigationContainer>
            <FlashMessage position="top" />
        </View>
    );
}

function iconSetup(route, focused, color, size) {
    let Component, icon;
    switch (route.name) {
        case "Home":
        case "Home Stack":
            Component = Ionicons;
            icon = "home";
            break;
        case "Gigs":
        case "Gigs Stack":
        case "My Gigs Stack":
            Component = FontAwesome5;
            icon = "tasks";
            break;
        case "Inbox":
        case "Inbox Stack":
            Component = FontAwesome5;
            icon = "inbox";
            break;
        case "Post":
        case "Post Stack":
            Component = AntDesign;
            icon = "pluscircle";
            color = !focused ? colors.PRIMARY_COLOR : color;
            break;
        case "Settings":
        default:
            Component = Ionicons;
            icon = "settings";
    }
    return <Component name={icon} size={size} color={color} />;
}
