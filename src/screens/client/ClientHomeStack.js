import { createNativeStackNavigator } from "@react-navigation/native-stack"
import ClientPostStack from "./ClientPostStack"
import { useSelector } from "react-redux"
import ClientHomeScreen from './ClientHomeScreen'

const Stack = createNativeStackNavigator()

export default function ClientHomeStack() {
    // const hasGigs = useSelector(state => state.auth.hasGigs)
    const hasGigs = true

    return (
        <Stack.Navigator>
            {hasGigs ? (
                <Stack.Screen name="Client Home Screen" component={ClientHomeScreen} />
            ) : (
                <Stack.Screen name='Post Screens' component={ClientPostStack} />
                )
            }
        </Stack.Navigator>
    )
}