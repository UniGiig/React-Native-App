import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MyGigs from "./MyGigsScreen";
import ViewGigStudent from "./ViewGigStudent";
import CancelScreen from "./CancelScreen";
import ChatScreen from '../ChatScreen'

const Stack = createNativeStackNavigator()

export default function MyGigsStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="My Gigs" component={MyGigs} />
            <Stack.Screen name="Chat Screen" component={ChatScreen} />
            <Stack.Screen name="View Gig" component={ViewGigStudent} />
            <Stack.Screen name="Cancel" component={CancelScreen} />
        </Stack.Navigator>
    )
}