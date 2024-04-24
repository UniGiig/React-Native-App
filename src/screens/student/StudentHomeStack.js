import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StudentHomeScreen from "./StudentHomeScreen";
import SetupScreen from "./SetupScreen";
import ApplyScreen from "./ApplyScreen";
import ViewGigStudent from "./ViewGigStudent";
import Setup2Screen from "./Setup2Screen";
import Notification from "../client/post/notiification";
import ChatScreen from "../ChatScreen";
import CancelScreen from "./CancelScreen";

const Stack = createNativeStackNavigator();

export default function StudentHomeStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerTitleStyle: {
                    fontSize: 20,
                },
            }}
        >
            <Stack.Screen
                name="Home"
                component={StudentHomeScreen}
                options={{ headerShown: true }}
            />
            <Stack.Screen
                name="Notification"
                component={Notification}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="Set Up 1"
                component={SetupScreen}
                options={{
                    title: "",
                }}
            />
            <Stack.Screen
                options={{
                    title: "",
                }}
                name="Set Up 2"
                component={Setup2Screen}
            />
            <Stack.Screen name="Apply" component={ApplyScreen} />
            <Stack.Screen
                name="ViewGigStudent"
                component={ViewGigStudent}
                options={{
                    title: "View Gig",
                }}
            />
            <Stack.Screen name="Chat Screen" component={ChatScreen} />
            <Stack.Screen name="Cancel" component={CancelScreen} />
        </Stack.Navigator>
    );
}
