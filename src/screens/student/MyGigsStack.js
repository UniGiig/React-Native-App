import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MyGigs from "./MyGigsScreen";
import ViewGigStudent from "./ViewGigStudent";
import CancelScreen from "./CancelScreen";
import ChatScreen from "../ChatScreen";

const Stack = createNativeStackNavigator();

export default function MyGigsStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerTitleStyle: {
                    fontSize: 20,
                },
            }}
        >
            <Stack.Screen
                name="My Gigs"
                options={{ title: "Manage Gigs" }}
                component={MyGigs}
            />
            <Stack.Screen name="Chat Screen" component={ChatScreen} />
            <Stack.Screen
                name="ViewGigStudent"
                component={ViewGigStudent}
                options={{
                    title: "View Gig",
                }}
            />
            <Stack.Screen name="Cancel" component={CancelScreen} />
        </Stack.Navigator>
    );
}
