import { createNativeStackNavigator } from "@react-navigation/native-stack"
import SettingsScreen from "./SettingsScreen"
import AccountInfoScreen from "./AccountInfoScreen"

const Stack = createNativeStackNavigator()

export default function SettingsStack() {
    return (
        <Stack.Navigator screenOptions={{
            headerTitleStyle: {
                fontSize: 20,
            },
        }}>
            <Stack.Screen name="Settings" component={SettingsScreen}   options={{ headerShown: false }} />
            <Stack.Screen name="Account Info" component={AccountInfoScreen} />
        </Stack.Navigator>
    )
}