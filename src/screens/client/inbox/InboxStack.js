import { createNativeStackNavigator } from "@react-navigation/native-stack";
import InboxScreen from "./InboxScreen";
import ChatScreen from '../../ChatScreen'

const Stack = createNativeStackNavigator()

export default function InboxStack() {
    return (
        <Stack.Navigator initialRouteName="Inbox Screen">
            <Stack.Screen name="Inbox Screen" component={InboxScreen} />
            <Stack.Screen name="Chat" component={ChatScreen} />
        </Stack.Navigator>
    )
}