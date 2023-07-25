import { createNativeStackNavigator } from "@react-navigation/native-stack";
import InboxScreen from "./InboxScreen";
import ChatScreen from "../ChatScreen";
import ViewJob from "./ViewJob";

const Stack = createNativeStackNavigator()

export default function StudentInboxStack() {

    return (
        <Stack.Navigator screenOptions={() => {
            return {
                // headerShown: false
            }
        }} initialRouteName="Inbox">
            <Stack.Screen name="Inbox" component={InboxScreen}/>
            <Stack.Screen name="Chat" component={ChatScreen} options={{
                headerShown: true
            }}/>
            <Stack.Screen name="View Job" component={ViewJob} />
        </Stack.Navigator>
    )
}