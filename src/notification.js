import React, { useEffect } from "react";
import messaging from "@react-native-firebase/messaging";
import * as Notifications from "expo-notifications";
import firestore from "@react-native-firebase/firestore";
import { View } from "react-native";
import { data } from "autoprefixer";

const PushNotification = ({ navigationRef }) => {
    useEffect(() => {
        // Set up the notification handler for the app
        Notifications.setNotificationHandler({
            handleNotification: async () => ({
                shouldShowAlert: true,
                shouldPlaySound: true,
                shouldSetBadge: false,
            }),
        });

        // Listen for user clicking on a notification
        const notificationClickSubscription =
            Notifications.addNotificationResponseReceivedListener(
                handleNotificationClick
            );

        // Handle user opening the app from a notification (when the app is in the background)
        messaging().onNotificationOpenedApp(remoteMessage => {
            console.log(
                "Notification caused app to open from background state:",
                remoteMessage
                // navigation
            );
            // if (remoteMessage?.data?.screen) {
            //     navigation.navigate(`${remoteMessage.data.screen}`);
            // }
        });

        // Check if the app was opened from a notification (when the app was completely quit)
        messaging()
            .getInitialNotification()
            .then(remoteMessage => {
                if (remoteMessage) {
                    console.log(
                        "Notification caused app to open from quit state:",
                        remoteMessage
                    );
                    // if (remoteMessage?.data?.screen) {
                    //     navigation.navigate(`${remoteMessage.data.screen}`);
                    // }
                }
            });

        // Handle push notifications when the app is in the background
        messaging().setBackgroundMessageHandler(async remoteMessage => {
            console.log("Message handled in the background!", remoteMessage);
            const notification = {
                title: remoteMessage.notification.title,
                body: remoteMessage.notification.body,
                data: remoteMessage.data, // optional data payload
            };

            // Schedule the notification with a null trigger to show immediately
            await Notifications.scheduleNotificationAsync({
                content: notification,
                trigger: null,
            });
        });

        // Listen for push notifications when the app is in the foreground
        const unsubscribe = messaging().onMessage(handlePushNotification);

        // Clean up the event listeners
        return () => {
            unsubscribe();
            notificationClickSubscription.remove();
        };
    }, []);

    // Handle user clicking on a notification and open the screen
    const handleNotificationClick = async response => {
        const isAppOpen = response?.notification?.request?.content?.data;
        const data_ = {
            isClient: isAppOpen ? response?.notification?.request?.content?.data?.isClient : response?.notification?.request?.trigger?.payload?.isClient,
            theadId: isAppOpen ? response?.notification?.request?.content?.data?.theadId : response?.notification?.request?.trigger?.payload?.theadId
        }
        const docRef = await firestore()
            .collection("chatSession")
            .where("theadId", "==", data_?.theadId)
            .get();
        const temp = docRef.docs.map(doc => doc.data());
        let finalObj = temp[0]
        let params
        if (data_?.isClient == 'false') {
            //this means loggedin user is studnet
            params = {
                gigId: finalObj.gigId,
                userId: finalObj.userId,
                profilePicture:
                    finalObj[finalObj.userId].profilePicture,
                name: finalObj[finalObj.userId].name,
                theadID: finalObj.theadId,
                title: finalObj.title,
                fcmToken: finalObj[finalObj.userId]?.pushNotificationKey,
            }
        } else {
            params = {
                gigId: finalObj.gigId,
                userId: finalObj.client_id,
                profilePicture:
                    finalObj[finalObj.client_id].profilePicture,
                name: finalObj[finalObj.client_id].name,
                theadID: finalObj.theadId,
                title: finalObj.title,
                fcmToken: finalObj[finalObj.client_id]?.pushNotificationKey,
            }
        }
        navigationRef.navigate("Inbox Stack", {
            screen: "Chat",
            params: params,
            initial: false,
        });
    };

    // Handle push notifications when the app is in the foreground
    const handlePushNotification = async remoteMessage => {
        const notification = {
            title: remoteMessage.notification.title,
            body: remoteMessage.notification.body,
            data: remoteMessage?.data, // optional data payload
        };
        
        // Schedule the notification with a null trigger to show immediately
       if (navigationRef?.current?.getCurrentRoute()?.name !== 'Chat' || navigationRef?.current?.getCurrentRoute()?.params?.theadID !== remoteMessage?.data?.theadId){
            await Notifications.scheduleNotificationAsync({
                content: notification,
                trigger: null,
            });
        }
    };

    // return <View/>;
};

export default PushNotification;
