import { createNativeStackNavigator } from "@react-navigation/native-stack";
import InboxScreen from "./InboxScreen";
import ChatScreen from '../../ChatScreen'
import ProfileScreen from "../ProfileScreen";

const Stack = createNativeStackNavigator()

export default function InboxStack() {
    return (
        <Stack.Navigator initialRouteName="Inbox Screen">
            <Stack.Screen name="Inbox Screen" component={InboxScreen} options={{
                title: "Inbox",
            }} />
            <Stack.Screen name="Chat" component={ChatScreen} />
            <Stack.Screen name="View Profile" component={ProfileScreen} />
        </Stack.Navigator>
    )
}