import { createNativeStackNavigator } from "@react-navigation/native-stack"
import ViewJob from './ViewJob'
import MyGigs from "./MyGigs"

const Stack = createNativeStackNavigator()

export default function MyGigsStack() {
    return <>
        <Stack.Navigator>
            <Stack.Screen name="My Gigs" component={MyGigs} />
            <Stack.Screen name="View Job" component={ViewJob} />
        </Stack.Navigator>
    </>
}