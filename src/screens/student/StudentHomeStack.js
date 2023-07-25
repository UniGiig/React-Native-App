import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StudentHomeScreen from "./StudentHomeScreen";
import ReviewScreen from "./ReviewScreen";
import SetupScreen from "./SetupScreen";
import ApplyScreen from "./ApplyScreen";

const Stack = createNativeStackNavigator()

export default function StudentHomeStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Home" component={StudentHomeScreen}/>
            <Stack.Screen name="Set Up 1" component={SetupScreen}/>
            <Stack.Screen name="Apply" component={ApplyScreen} />
            <Stack.Screen name="Review" component={ReviewScreen} />
        </Stack.Navigator>
    )
}