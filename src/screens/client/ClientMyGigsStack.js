import { createNativeStackNavigator } from "@react-navigation/native-stack"
import ViewGigClient from './ViewGigClient'
import ProfileScreen from './ProfileScreen'
import MyGigs from "./MyGigs"
import ApplicantsScreen from "./Applicants/ApplicantsScreen"
import RateScreen from "./RateScreen"
import ChatScreen from "../ChatScreen"
// import CancelScreen from "./CancelScreen"

const Stack = createNativeStackNavigator()

export default function ClientMyGigsStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="MyGigs" component={MyGigs} />
            <Stack.Screen name="ViewGigClient" component={ViewGigClient} />
            <Stack.Screen name="Profile Screen" component={ProfileScreen} />
            <Stack.Screen name="Applicants" component={ApplicantsScreen} />
            <Stack.Screen name="Rate Screen" component={RateScreen} />
            <Stack.Screen name="Chat Screen" component={ChatScreen} />
            {/* <Stack.Screen name="Cancel" component={CancelScreen} /> */}
        </Stack.Navigator>
    )
}
