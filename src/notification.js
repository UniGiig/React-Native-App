import { useEffect } from "react";
import messaging from "@react-native-firebase/messaging";
import * as Notifications from "expo-notifications";
import firestore from "@react-native-firebase/firestore";
import { useDispatch, useSelector } from "react-redux";
import {
    replaceOtherGigs,
    replacePastGigs,
    replacePendingGigs,
    replaceScheduledGigs,
} from "./redux/reducers/studentDataReducer";
import apis from "./api_services/apis";
import {
    replaceHomeGigs,
    replacePastGigs as replacePastGigsClient,
} from "./redux/reducers/clientDataReducer";

const PushNotification = ({ navigationRef }) => {
    const token = useSelector(state => state.auth.token);
    const isClientUser = useSelector(state => state.auth.isClient);
    const userId = useSelector(state => state.auth.tokenData._id);
    const dispatch = useDispatch();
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
                title: remoteMessage?.notification?.title,
                body: remoteMessage?.notification?.body,
                data: remoteMessage?.data, // optional data payload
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
        let isGig = false;
        console.log("Response in notification system", response)
        if (response?.notification?.request?.content?.data) {
            let gigData = response?.notification?.request?.content?.data;
            isGig = gigData?.hasOwnProperty("notificationType") ? true : false;
        } else {
            if (response?.notification?.request?.trigger?.payload?.data) {
                let gigData = JSON.parse(
                    response?.notification?.request?.trigger?.payload?.data
                );
                isGig = gigData?.hasOwnProperty("otherData") ? true : false;
            } else {
                isGig = false;
            }
        }
        if (isGig) {
            navigateToGig(response);
        } else {
            navigateToChat(response);
        }
    };

    const navigateToGig = async response => {
        const isAppOpen = response?.notification?.request?.content?.data;
        const data_ = isAppOpen
            ? response?.notification?.request?.content?.data
            : JSON.parse(
                  response?.notification?.request?.trigger?.payload?.data
              )?.otherData;
        switch (data_?.notificationType) {
            case "gigCreated":
                onNewGig(data_);
                break;
            case "gigApplied":
                gigApplied(data_);
                break;
            case "studentHired":
                onStudentHired(data_);
                break;
            case "gigCompleted":
                onGigComplete(data_);
                break;
            case "gigCancelled":
                gigCancelled(data_);
                break;
            case "gigRescheduled":
                onStudentHired(data_);
                break;
            case "gigRated":
                gigRated();
                break;

            default:
                break;
        }
    };

    const navigateToChat = async response => {
        const isAppOpen = response?.notification?.request?.content?.data;
        const data_ = {
            isClient: isAppOpen
                ? response?.notification?.request?.content?.data?.isClient
                : response?.notification?.request?.trigger?.payload?.isClient,
            theadId: isAppOpen
                ? response?.notification?.request?.content?.data?.theadId
                : response?.notification?.request?.trigger?.payload?.theadId,
        };
        const docRef = await firestore()
            .collection("chatSession")
            .where("theadId", "==", data_?.theadId)
            .get();
        const temp = docRef.docs.map(doc => doc.data());
        let finalObj = temp[0];
        let params;
        if (data_?.isClient == "false") {
            //this means loggedin user is studnet
            params = {
                gigId: finalObj.gigId,
                userId: finalObj.userId,
                profilePicture: finalObj[finalObj.userId].profilePicture,
                name: finalObj[finalObj.userId].name,
                theadID: finalObj.theadId,
                title: finalObj?.title,
                fcmToken: finalObj[finalObj.userId]?.pushNotificationKey,
            };
        } else {
            params = {
                gigId: finalObj.gigId,
                userId: finalObj.client_id,
                profilePicture: finalObj[finalObj.client_id].profilePicture,
                name: finalObj[finalObj.client_id].name,
                theadID: finalObj.theadId,
                title: finalObj?.title,
                fcmToken: finalObj[finalObj.client_id]?.pushNotificationKey,
            };
        }
        navigationRef.navigate("Inbox Stack", {
            screen: "Chat",
            params: params,
            initial: false,
        });
    };

    const handlePushNotification = async remoteMessage => {
        if (remoteMessage.hasOwnProperty("notification")) {
            if (remoteMessage?.data?.data) {
                // client gig notification
                handleForegroundGig(remoteMessage);
            } else {
                // common chat notification
                handleForegroundChat(remoteMessage);
            }
        } else {
            // student gig notification
            handleForegroundGig(remoteMessage);
        }
    };

    // Handle push notifications when the app is in the foreground
    const handleForegroundChat = async remoteMessage => {
        const notification = {
            title: remoteMessage?.notification?.title,
            body: remoteMessage?.notification?.body,
            data: remoteMessage?.data, // optional data payload
        };

        // Schedule the notification with a null trigger to show immediately
        if (
            navigationRef?.current?.getCurrentRoute()?.name !== "Chat" ||
            navigationRef?.current?.getCurrentRoute()?.params?.theadID !==
                remoteMessage?.data?.theadId
        ) {
            await Notifications.scheduleNotificationAsync({
                content: notification,
                trigger: null,
            });
        }
    };

    const handleForegroundGig = async remoteMessage => {
        const notification = {};
        if (remoteMessage.hasOwnProperty("notification")) {
            let gigData = JSON.parse(remoteMessage?.data?.data);
            notification.title = remoteMessage?.notification?.title;
            notification.body = remoteMessage?.notification?.body;
            notification.data = gigData?.otherData;
        } else {
            notification.title = remoteMessage?.data?.title;
            notification.body = remoteMessage?.data?.message;
            notification.data = remoteMessage?.data;
        }

        await Notifications.scheduleNotificationAsync({
            content: notification,
            trigger: null,
        });
    };

    const onNewGig = async gigData => {
        console.log(token);
        console.log(gigData);
        apis.getApiCall("/gig/", "", token, res => {
            if (res.data.data.activeGigs?.data?.length) {
                const gig = res?.data?.data?.activeGigs?.data?.find(item => {
                    return item?._id === gigData?.gigId;
                });
                dispatch(replaceOtherGigs(res.data.data));
                if (gig?._id) {
                    navigationRef.navigate("Home Stack", {
                        screen: "ViewGigStudent",
                        params: JSON.stringify(gig),
                        initial: false,
                    });
                }
            }
        });
    };

    const onGigComplete = async gigData => {
        console.log(token);
        apis.getApiCall("/gig/past", "", token, res => {
            if (res.data.data.data.length) {
                const gig = res?.data.data.data?.find(item => {
                    return item?._id === gigData?.gigId;
                });
                dispatch(replacePastGigs(res?.data.data.data));
                if (gig?._id) {
                    navigationRef.navigate("Gigs Stack", {
                        screen: "ViewGigStudent",
                        params: JSON.stringify(gig),
                        initial: false,
                    });
                } else {
                    navigationRef.navigate("Gigs Stack", {
                        screen: "My Gigs",
                        params: { isFromNotificationforPast: true },
                        initial: false,
                    });
                }
            }
        });
    };

    const onStudentHired = async gigData => {
        apis.getApiCall("/gig/scheduled", "", token, res => {
            if (res.data.data.data?.length) {
                const gig = res?.data.data.data?.find(item => {
                    return item?._id === gigData?.gigId;
                });
                dispatch(replaceScheduledGigs(res.data.data.data));
                if (gig?._id) {
                    navigationRef.navigate("Gigs Stack", {
                        screen: "ViewGigStudent",
                        params: JSON.stringify(gig),
                        initial: false,
                    });
                } else {
                    navigationRef.navigate("Gigs Stack", {
                        screen: "My Gigs",
                        params: {},
                        initial: false,
                    });
                }
            }
        });
    };

    const gigRated = async () => {
        navigationRef.navigate("Settings Stack", {
            screen: "My Profile",
            params: { userId: userId },
            initial: false,
        });
    };
    const gigApplied = async gigData => {
        console.log(isClientUser);
        if (isClientUser) {
            apis.getApiCall("/gig/client/home", "", token, res => {
                dispatch(replaceHomeGigs(res?.data?.data));
                const gig = res?.data?.data?.activeGigs?.data?.find(item => {
                    return item?._id === gigData?.gigId;
                });
                if (gig?._id) {
                    navigationRef.navigate("Home Stack", {
                        screen: "Applicants Screen",
                        params: {
                            gigId: gig._id,
                            gigTitle: gig.title,
                        },
                        initial: false,
                    });
                }
            });
        } else {
            apis.getApiCall("/gig/requests", "", token, res => {
                dispatch(replacePendingGigs(res?.data?.data?.data));
                navigationRef.navigate("Gigs Stack", {
                    screen: "My Gigs",
                    params: { isFromNotification: true },
                    initial: false,
                });
            });
        }
    };

    const gigCancelled = async gigData => {
        if (isClientUser) {
            apis.getApiCall("/gig/past", "", token, res => {
                if (res.data.data.data.length) {
                    const gig = res?.data.data.data?.find(item => {
                        return item?._id === gigData?.gigId;
                    });
                    dispatch(replacePastGigsClient(res?.data.data.data));
                    if (gig?._id) {
                        navigationRef.navigate("My Gigs Stack", {
                            screen: "ViewGigClient",
                            params: { gigId: gig?._id, gigData: gig },
                            initial: false,
                        });
                    }
                }
            });
        } else {
            onGigComplete(gigData);
        }
    };
};

export default PushNotification;
