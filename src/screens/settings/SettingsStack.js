import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SettingsScreen from "./SettingsScreen";
import AccountInfoScreen from "./AccountInfoScreen";
import ProfileScreen from "../client/ProfileScreen";

const Stack = createNativeStackNavigator();

export default function SettingsStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerTitleStyle: {
                    fontSize: 20,
                },
            }}
        >
            <Stack.Screen
                name="Settings"
                component={SettingsScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen name="Account Info" component={AccountInfoScreen} />
            <Stack.Screen name="My Profile" component={ProfileScreen} />
        </Stack.Navigator>
    );
}
