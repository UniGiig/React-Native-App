import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MyGigs from "./MyGigsScreen";
import ViewGigStudent from "./ViewGigStudent";

const Stack = createNativeStackNavigator()

export default function MyGigsStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="My Gigs" component={MyGigs} />
            <Stack.Screen name="View Gig" component={ViewGigStudent} />
        </Stack.Navigator>
    )
}