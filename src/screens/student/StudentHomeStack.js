import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StudentHomeScreen from "./StudentHomeScreen";
import SetUp1Screen from "../auth/SetUp1Screen";
import OTPScreen from "../auth/OTPScreen";
import ReviewScreen from "./ReviewScreen";

const Stack = createNativeStackNavigator()

export default function StudentHomeStack() {
    return (
        <Stack.Navigator screenOptions={() => {
            return {
                headerShown: false
            }
        }}>
            <Stack.Screen name="Home" component={StudentHomeScreen}/>
            <Stack.Screen name="Set Up 1" component={SetUp1Screen}/>
            <Stack.Screen name="OTP" component={OTPScreen} />
            <Stack.Screen name="Review" component={ReviewScreen} />
        </Stack.Navigator>
    )
}