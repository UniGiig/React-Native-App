import { createNativeStackNavigator } from "@react-navigation/native-stack"
import ClientHomeScreen from "./NewHomeScreen"
import ApplicantsScreen from "../ApplicantsScreen"
import PostScreen from "./NewPostScreen"
import ReviewPostScreen from "./ReviewPost"

const Stack = createNativeStackNavigator()

export default function ClientPostStack() {
    return (
        <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name='Home' component={ClientHomeScreen} />
            <Stack.Screen name='Post Screen' component={PostScreen} />
            <Stack.Screen name='Review Post' component={ReviewPostScreen} />
            <Stack.Screen name='Applicants Screen' component={ApplicantsScreen} />
        </Stack.Navigator>
    )
}