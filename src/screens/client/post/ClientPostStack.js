import { createNativeStackNavigator } from "@react-navigation/native-stack"
import ClientHomeScreen from "./NewHomeScreen"
import ApplicantsScreen from "../Applicants/ApplicantsScreen"
import PostScreen from "./NewPostScreen"
import ReviewPostScreen from "./ReviewPost"
import Notification from "./notiification"
import { useNavigation } from "expo-router"
const Stack = createNativeStackNavigator()

export default function ClientPostStack() {

    return (
        <Stack.Navigator screenOptions={{
            headerTitleStyle: {
                fontSize: 20,
            },
        }} initialRouteName="Home">
            <Stack.Screen
                name="Home"
                component={ClientHomeScreen}
                options={{
                    title: "",
                }}
            />
            <Stack.Screen
                name="Notification"
                component={Notification}
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="Post Screen"
                component={PostScreen}
                options={{
                    title: "Post a Gig",
                }}
            />
            <Stack.Screen name="Review Post" component={ReviewPostScreen} />
            <Stack.Screen
                name="Applicants Screen"
                component={ApplicantsScreen}
            />
        </Stack.Navigator>
    );
}