import CalendarPicker from "react-native-calendar-picker";

function calendarPicker() {
    return (
        <CalendarPicker onDateChange={console.log} />
    );
}





import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { v4 as uuidv4 } from "uuid";

const sessiontoken = uuidv4();

function addressAutocomplete() {
    return (
        <GooglePlacesAutocomplete placeholder="Search" enablePoweredByContainer={false} query={{ key: "AIzaSyAs7fOivQeVLBR5tYjM_3VIMq9p9k0nqSo", language: "en", sessiontoken }} onPress={(data) => console.log(data)} />
    );
};





import * as Notifications from "expo-notifications";

async function getDevicePushNotificationToken() {
    Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldShowAlert: true,
            shouldPlaySound: true,
            shouldSetBadge: true,
        })
    });
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }
    if (finalStatus !== "granted") {
        return null;
    }
    pushTokenInfo = (await Notifications.getDevicePushTokenAsync());
    if (pushTokenInfo.type === "android") {
        Notifications.setNotificationChannelAsync("default", {name: "default", importance: Notifications.AndroidImportance.MAX, vibrationPattern: [0, 250, 250, 250], lightColor: "#EE4C37"});
    }
    return pushTokenInfo.data;
}

await getDevicePushNotificationToken();