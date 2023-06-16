import AuthScreen from "../screens/auth/StudentAuthScreen";
import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import SetUp1Screen from "../screens/auth/SetUp1Screen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignUp1Screen from "../screens/auth/SignUp1Screen";
import EmailOTPScreen from "../screens/auth/EmailOTPScreen";
import OTPScreen from "../screens/auth/OTPScreen";
import { Pressable } from "react-native";
import { Text } from "react-native";
import { useContext } from "react";
import { SetStateContext, StateContext } from "../../StateContext";

const Stack = createNativeStackNavigator()

export default function StudentAuthStack() {
    // const state = useContext(StateContext)
    // const setState = useContext(SetStateContext)

    // const skipButton = (destination, navigation) => {
    //     return () => (
    //         <Pressable onPress={() => {
    //             destination != "Home" && navigation.navigate(destination);
    //             destination == "Home" && setState({...state, stage: 1})
    //         }}>
    //         <Text style={{color: '#3680f6', fontSize: 18}}>Skip</Text>
    //         </Pressable>
    //     )
    // }

    return (
        <Stack.Navigator initialRouteName="Auth">
            <Stack.Screen
                name="Auth"
                component={AuthScreen}
                options={{
                    title: "Home",
                    headerShown: false
                }}
            />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="Email OTP" component={EmailOTPScreen} />
            <Stack.Screen name='Sign Up 1' component={SignUp1Screen} options={({ navigation }) => {
                return {
                    title: "Welcome to Unigiig",
                    // headerRight: skipButton("Home", navigation)
                }
            }}
            />
            <Stack.Screen name="Set Up 1" component={SetUp1Screen} options={({ navigation }) => {
                    return {
                        title: "Welcome to Unigiig",
                        // headerRight: skipButton("Sign Up 2", navigation)
                    }
                }}
            />
            <Stack.Screen name="OTP" component={OTPScreen} options={({ navigation }) => {
                return {
                    // headerRight: skipButton("Sign Up 2", navigation)
                }
            }} />
        </Stack.Navigator>
    )
}