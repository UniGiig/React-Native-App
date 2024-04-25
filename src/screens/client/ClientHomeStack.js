import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ClientPostStack from "./post/ClientPostStack";
import { useSelector } from "react-redux";
import ClientHomeScreen from "./post/clientHome/ClientHomeScreen";
import ApplicantsScreen from "./Applicants/ApplicantsScreen";
import ReviewHireScreen from "./ReviewHireScreen";
import ChatScreen from "../ChatScreen";
import ProfileScreen from "./ProfileScreen";
import ViewGigClient from "./ViewGigClient";
import Notification from "./post/notiification";
import EditGigScreen from "./EditGigScreen";
import UnlistGigScreen from "./UnlistGigScreen";
import CancelScreen from "./CancelScreen";
import Reschedule from "./post/reschedule";
import RateScreen from "./RateScreen";

const Stack = createNativeStackNavigator();

export default function ClientHomeStack() {
    const hasGigs = useSelector(state => state.auth.hasGigs);
    // const hasGigs = true

    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: hasGigs,
                headerTitleStyle: {
                    fontSize: 20,
                },
                headerBackTitleVisible: false,
            }}
        >
            {hasGigs ? (
                <>
                    <Stack.Screen
                        name="Client Home Screen"
                        component={ClientHomeScreen}
                        options={{
                            headerShown: false,
                        }}
                    />
                    <Stack.Screen
                        name="Applicants Screen"
                        component={ApplicantsScreen}
                        options={{
                            title: "Applicants",
                        }}
                    />
                    <Stack.Screen
                        name="Review Hire"
                        options={{
                            title: "Review & Hire",
                            headerBackTitleVisible: false,
                            headerBackTitleStyle: {
                                fontSize: 0,
                            },
                        }}
                        component={ReviewHireScreen}
                    />
                    <Stack.Screen name="Chat Screen" component={ChatScreen} />
                    <Stack.Screen
                        name="Profile Screen"
                        component={ProfileScreen}
                    />
                    <Stack.Screen
                        name="ViewGigClient"
                        component={ViewGigClient}
                        options={{
                            title: "View Gig",
                        }}
                    />
                    <Stack.Screen
                        name="Edit Screen"
                        component={EditGigScreen}
                        options={{
                            title: "Edit Gig",
                        }}
                    />
                    <Stack.Screen
                        name="Unlist Screen"
                        component={UnlistGigScreen}
                        options={{
                            title: "Request Unlist",
                        }}
                    />
                    <Stack.Screen
                        name="Notification"
                        component={Notification}
                        options={{ headerShown: false }}
                    />
                    <Stack.Screen
                        name="Reschedule"
                        component={Reschedule}
                        options={{ headerShown: false }}
                    />

                    <Stack.Screen name="Cancel" component={CancelScreen} />
                    <Stack.Screen name="Rate Screen" component={RateScreen} />
                </>
            ) : (
                <Stack.Screen name="Post Screens" component={ClientPostStack} />
            )}
        </Stack.Navigator>
    );
}
