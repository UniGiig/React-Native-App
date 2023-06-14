import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthScreen from '../screens/auth/ClientAuthScreen'
import LoginScreen from '../screens/auth/LoginScreen'
import RegisterScreen from '../screens/auth/RegisterScreen';
import PhoneNumberScreen from '../screens/auth/PhoneNumberScreen'
import OTPScreen from '../screens/auth/OTPScreen';
import SignUp1Screen from '../screens/auth/SignUp1Screen';

const Stack = createNativeStackNavigator();

export default function ClientAuthStack() {
    return (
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
            <Stack.Screen name='Phone Number' component={PhoneNumberScreen} />
            <Stack.Screen name="OTP" component={OTPScreen} />
            <Stack.Screen name="Sign Up 1" component={SignUp1Screen} />
        </Stack.Navigator>
    )
}