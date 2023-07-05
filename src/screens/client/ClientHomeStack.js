import { createNativeStackNavigator } from "@react-navigation/native-stack"
import ClientHomeScreen from "./ClientHomeScreen"
import ApplicantsScreen from "./ApplicantsScreen"

const Stack = createNativeStackNavigator()

export default function ClientHomeStack() {
    return (
        <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name='Home' component={ClientHomeScreen} />
            <Stack.Screen name='Applicants Screen' component={ApplicantsScreen} />
        </Stack.Navigator>
    )
}