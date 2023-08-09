import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StudentHomeScreen from "./StudentHomeScreen";
import ReviewScreen from "./ReviewScreen";
import SetupScreen from "./SetupScreen";
import ApplyScreen from "./ApplyScreen";
import ViewGigStudent from "./ViewGigStudent";
import Setup2Screen from './Setup2Screen'

const Stack = createNativeStackNavigator()

export default function StudentHomeStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Home" component={StudentHomeScreen}/>
            <Stack.Screen name="Set Up 1" component={SetupScreen} options={{
                title: "Setup Profile"
            }}/>
            <Stack.Screen name="Set Up 2" component={Setup2Screen} />
            <Stack.Screen name="Apply" component={ApplyScreen} />
            <Stack.Screen name="Review" component={ReviewScreen} />
            <Stack.Screen name="ViewGigStudent" component={ViewGigStudent} options={{
                title: "View Job"
            }} />
        </Stack.Navigator>
    )
}