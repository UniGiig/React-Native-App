// import CalendarPicker from "react-native-calendar-picker";

// function calendarPicker() {
//     return (
//         <CalendarPicker onDateChange={console.log} />
//     );
// }




// // Google Address Autosuggest
// import React, { useState } from "react";
// import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete"; // npx expo install react-native-google-places-autocomplete
// import { v4 as generateRandomID } from "uuid";

// function addressAutocomplete() {
//     const [formattedText, setFormattedText] = useState(""); // formattedText will be filled if the user uses the autocomplete suggestion, or else it will be empty
//     const [rawText, setRawText] = useState(""); // for API calls, use formattedText if it's not empty, else use rawText
//     const sessiontoken = generateRandomID(); // sessiontoken can be anything, just that it needs to be different user to user; I just generate one using the uuid library
//     return (
//         <GooglePlacesAutocomplete
//             enablePoweredByContainer={ false }
//             query={{ key: "AIzaSyAs7fOivQeVLBR5tYjM_3VIMq9p9k0nqSo", language: "en", sessiontoken }} // that is Aarav's API token
//             onPress={ setFormattedText }
//             onChangeText={ setRawText }
//             styles={{
//                 textInput: {
//                     // text input styles attribute goes here
//                 }
//             }}
//             placeholder={ "" } // text input placeholder attribute goes here
//             textInputProps={{
//                 // all other text input attributes go here
//             }}
//         />
//     );
// };




// // Expo Notifications Usage
// import * as Notifications from "expo-notifications";

// async function getDevicePushNotificationToken() {
//     Notifications.setNotificationHandler({
//         handleNotification: async () => ({
//             shouldShowAlert: true,
//             shouldPlaySound: true,
//             shouldSetBadge: true,
//         })
//     });
//     const { status: existingStatus } = await Notifications.getPermissionsAsync();
//     let finalStatus = existingStatus;
//     if (existingStatus !== "granted") {
//         const { status } = await Notifications.requestPermissionsAsync();
//         finalStatus = status;
//     }
//     if (finalStatus !== "granted") {
//         return null;
//     }
//     pushTokenInfo = (await Notifications.getDevicePushTokenAsync());
//     if (pushTokenInfo.type === "android") {
//         Notifications.setNotificationChannelAsync("default", {name: "default", importance: Notifications.AndroidImportance.MAX, vibrationPattern: [0, 250, 250, 250], lightColor: "#EE4C37"});
//     }
//     return pushTokenInfo.data;
//     await getDevicePushNotificationToken();
// }

// // await getDevicePushNotificationToken();