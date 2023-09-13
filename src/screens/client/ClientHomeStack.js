import { createNativeStackNavigator } from "@react-navigation/native-stack"
import ClientPostStack from "./post/ClientPostStack"
import { useSelector } from "react-redux"
import ClientHomeScreen from './post/clientHome/ClientHomeScreen'
import ApplicantsScreen from "./Applicants/ApplicantsScreen"
import ReviewHireScreen from "./ReviewHireScreen"

const Stack = createNativeStackNavigator()

export default function ClientHomeStack() {
    const hasGigs = useSelector(state => state.auth.hasGigs)
    // const hasGigs = true

    return (
        <Stack.Navigator screenOptions={{
            headerShown: hasGigs
        }}>
            {hasGigs ? (
                <>
                    <Stack.Screen name="Client Home Screen" component={ClientHomeScreen} options={{
                        headerShown: false
                    }} />
                    <Stack.Screen name="Applicants Screen" component={ApplicantsScreen} />
                    <Stack.Screen name="Review Hire" component={ReviewHireScreen} />
                </>
            ) : (
                <Stack.Screen name='Post Screens' component={ClientPostStack} />
                )
            }
        </Stack.Navigator>
    )
}