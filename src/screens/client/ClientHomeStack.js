import { createNativeStackNavigator } from "@react-navigation/native-stack"
import ClientPostStack from "./ClientPostStack"

const Stack = createNativeStackNavigator()

export default function ClientHomeStack() {
    return (
        <Stack.Navigator initialRouteName="Post Screens">
            <Stack.Screen name='Post Screens' component={ClientPostStack} />
        </Stack.Navigator>
    )
}