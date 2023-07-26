import { Slot, Stack, Tabs } from 'expo-router';
import { MaterialTopTabs } from '../../src/navigator/TopTabs';

export default function HomeLayout() {
    return (
        <MaterialTopTabs>
            <MaterialTopTabs.Screen name="(tabs)/student" options={(c,d,e,f)=> ({
                title: "Student",
                tabBarStyle: tabBarStyleSetup(c,d,e,f)
            })} />
            <MaterialTopTabs.Screen name="(tabs)/client" options={{
                title: "Client"
            }} />
        </MaterialTopTabs>
    );
}

function iconSetup(route, focused, color, size) {
    switch (route.name) {
        case "Home":
        case "Home Stack":
            Component = Ionicons
            icon = "home"
            break;
        case "Gigs":
            Component = FontAwesome5
            icon = "tasks"
            break;
        case "Inbox":
        case "Inbox Stack":
            Component = FontAwesome5
            icon = "inbox"
            break;
        case "Settings":
            Component = Ionicons
            icon = "settings"
            break;
        case "Post":
            Component = AntDesign
            icon = "pluscircle"
            break;
        default:
            Component = Ionicons
            icon = "settings"
    }
    return <Component name={icon} size={size} color={color} />
}

function tabBarStyleSetup(route,a,b,c) {
    console.log(route,a,b,c);
    // const focusedRouteName = getFocusedRouteNameFromRoute(route);

    // // If the focused route name doesn't exist, it means that we are on the original 
    // if (!focusedRouteName || focusedRouteName === 'Auth') {
    //     return { display: 'flex' };
    // }

    // return { display: 'none' };
}