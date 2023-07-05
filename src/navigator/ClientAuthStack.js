import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthScreen from '../screens/auth/ClientAuthScreen'
import PhoneNumberScreen from '../screens/client/PhoneNumberScreen'
import OTPScreen from '../screens/auth/OTPScreen';
import SignUp1Screen from '../screens/client/SignUp1Screen';

const Stack = createNativeStackNavigator();

export default function ClientAuthStack() {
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
            <Stack.Screen name='Phone Number' component={PhoneNumberScreen} />
            <Stack.Screen name="OTP" component={OTPScreen} />
            <Stack.Screen name="Sign Up 1" component={SignUp1Screen} options={{
                    title: "Welcome to Unigiig"
                }}
            />
        </Stack.Navigator>
    )
}