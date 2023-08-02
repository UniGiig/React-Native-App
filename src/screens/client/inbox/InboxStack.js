import { createNativeStackNavigator } from "@react-navigation/native-stack";
import InboxScreen from "./InboxScreen";
import ChatScreen from '../../ChatScreen'

const Stack = createNativeStackNavigator()

export default function InboxStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Inbox Screen" component={InboxScreen} />
            <Stack.Screen name="Chat Screen" component={ChatScreen} />
        </Stack.Navigator>
    )
}