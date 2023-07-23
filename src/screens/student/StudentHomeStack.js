import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StudentHomeScreen from "./NewStudentHomeScreen";
import SetUp1Screen from "../auth/SetUp1Screen";
import OTPScreen from "../auth/OTPScreen.archive";
import ReviewScreen from "./ReviewScreen";
import SetupScreen from "./SetupScreen";

const Stack = createNativeStackNavigator()

export default function StudentHomeStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Home" component={StudentHomeScreen}/>
            <Stack.Screen name="Set Up 1" component={SetupScreen}/>
            <Stack.Screen name="OTP" component={OTPScreen} />
            <Stack.Screen name="Review" component={ReviewScreen} />
        </Stack.Navigator>
    )
}