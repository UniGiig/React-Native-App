// /@ts-check
import { useState, useCallback, useEffect } from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";
import { View, Image, Text, Platform, Pressable, Alert } from "react-native";
import TouchableOpacity from "../components/TouchableOpacity";
import { LinearGradient } from "expo-linear-gradient";
import {
    Bubble,
    Composer,
    GiftedChat,
    Message,
    MessageText,
    Time,
} from "react-native-gifted-chat";
import firestore from "@react-native-firebase/firestore";
import { useDispatch, useSelector } from "react-redux";
import { apply, validateUserSetup } from "../utils/handleSetup";
import { moderateScale } from "../constants/responsive";
import React from "react";
import constants from "../constants/constants";
import { updateApplicantsForGigIfNecessary } from "../redux/reducers/clientDataReducer";
import { login, updateProfileInfoIfNessacary } from "../redux/reducers/authReducer";
import { useIsFocused } from "@react-navigation/native";
import apis from "../api_services/apis";
import { endpoints } from "../api_services/endpoints";
import { apiPostRequest } from "../redux/reducers/otpDataReducer";
import { boringApiPostRequest } from "../api_services/apis";


/**
 * @function ChatScreen
 *
 * This is meant to be a list of all of the params that we need
 * Please simiplify this if you can
 * Also, make sure this list is exahustive
 * We may be able to remove a significant amount of these by adding redux onto the student side
 * Made using this regex to find all of the params: /route\??\.params\??\./
 * @param {Object} params
 * @param {Object} params.route
 * @param {Object} params.route.params
 * @param {String} params.route.params.gigId Used to generate the thread id among other things
 * @param {String} params.route.params.userId Opposing id
 * @param {String} params.route.params.profilePicture Used as a backup
 * @param {Object} params.navigation
 * @param {function} params.navigation.addListener
 * @param {Function} params.navigation.navigate
 * @returns {React.Component}
 */
export default function ChatScreen({ navigation, route }) {
    const isFocused = useIsFocused();
    const gigId = route?.params?.gigId;
    const gig = route?.params?.gig;
    const authData = useSelector(state => state.auth);
    const currentUserId = useSelector(state => state.auth.tokenData._id);
    const loginUser = useSelector(state => state.auth);
    const profilePicture =
        useSelector(state => state.auth.profileInfo?.profilePicture) ||
        route.params.profilePicture;
    const userType = useSelector(state => state.auth.isClient);

    const [chatSession, setChatSession] = useState({});

    const gigTitle = chatSession?.title; // This is the title of the gig

    let userName, // This is the name of the other person
        studentId, // This is the id of the other student
        client_id, // The clients id
        opposingPicture, // The other persons profile picture
        opposingId; // The id of the other person
    if (authData.isClient) {
        opposingId = studentId = route?.params?.userId;
        
        client_id = currentUserId;
        const student = chatSession[opposingId];
        userName = student?.name;
        opposingPicture = { uri: student?.profilePicture };
    } else {
        opposingId = client_id = route?.params?.userId;
        studentId = currentUserId;
        const client = chatSession[opposingId];
        userName = client?.name;
        opposingPicture = { uri: client?.profilePicture };
    }
    // This is the id of the thread
    const theadID =
        client_id + "_" + gigId + "_" + studentId ||
        client_id + "_" + studentId;

    const [chats, setMessages] = useState([]);

    const dispatch = useDispatch();

    const token = useSelector(state => state.auth.token);


    useEffect(() => {
        // dispatch
        if (authData.isClient) {
            dispatch(updateApplicantsForGigIfNecessary(gigId));
            dispatch(updateProfileInfoIfNessacary);
        }
    }, [gigId]);

    useEffect(() => {
        function onResult(querySnapshot) {
            setChatSession(querySnapshot.data());
        }
        function onError(error) {
            console.log(error);
        }

        const unsubscribe = firestore()
            .collection("chatSession")
            .doc(theadID)
            .onSnapshot(onResult, onError);
        return () => unsubscribe();
    }, []);


    // Piyush - TO FIND OUT THE USER IS PRESENT OR NOT
    useEffect(() => {
        boringApiPostRequest({
            endPoint: endpoints.shared.profileInfo + "?userId=" + studentId,
            data: {},
            token
            // success: data => {
            //     setData({
            //         ...data,
            //         name: data.firstName + " " + data.lastName,
            //         stars: data.averageRating,
            //         description: data.aboutYourSelf,
            //     });
            // },
        }); 
    }, [])


    

    // async function getChat() {
    //     firestore()
    //         .collection("chats")
    //         .where("thredID", "==", theadID)
    //         .orderBy("createdAt", "desc")
    //         .get()
    //         .then(querySnapShot => {
    //             console.log("🚀 ~ getChat ~ querySnapShot:");
    //             const newmsg = querySnapShot.docs.map(doc => ({
    //                 data: doc.data(),
    //                 _id: doc.data()._id,
    //                 // True id:
    //                 // _id: doc.id,
    //                 createdAt: doc.data().createdAt.toDate(),
    //                 text: doc.data().text,
    //                 user: doc.data().user,
    //             }));
    //             setMessages(newmsg);
    //         });
    // }

    // To reset unread count while chat screen open
    useEffect(() => {
        const subscriber = firestore()
            .collection("chatSession")
            .where("theadId", "==", theadID)
            .onSnapshot(docs => {
                docs.docs.map(doc => {
                    const data = doc.data();
                    const newData = { ...data };
                    let checkCount =
                        newData[authData.isClient ? client_id : studentId]
                            .unread;

                    if (checkCount != 0) {
                        newData[
                            authData.isClient ? client_id : studentId
                        ].unread = 0;
                        doc.ref.update(newData);
                    }
                });
            });
        return () => subscriber();
    }, [theadID]);

    useEffect(() => {
        const subscriber = firestore()
            .collection("chats")
            .where("thredID", "==", theadID)
            .orderBy("createdAt", "desc")
            .onSnapshot(docs => {
                const snapMessages = docs.docs.map(doc => ({
                    data: doc.data(),
                    _id: doc.data()._id,
                    createdAt: doc.data().createdAt.toDate(),
                    text: doc.data().text,
                    user: doc.data().user,
                }));
                setMessages(snapMessages);
            });
        return () => subscriber();
    }, [theadID]);

    function viewProfile() {
        if (authData.isClient) {
            navigation.navigate("View Profile", { userId: studentId });
        }
    }

    function viewGig() {
        // navigation.navigate("View Job", gigId);
    }

    // useEffect(() => {
    //     const unsubscribe = navigation.addListener("focus", () => {
    //         // Screen was focused
    //         getChat();
    //     });
    //     return unsubscribe;
    // }, [navigation]);

    // useEffect(() => {
    //     if (isClick){
    //         // setTimeout(() => {
    //         //     getChat();
    //         // }, 250);
    //         // dispatch(setIsClick(false));
    //     }
    // }, [isClick]);

    const sendPushNotification = message => {
        try {
            const toValue = route.params?.fcmToken;
            console.log(opposingId)
            dispatch(apiPostRequest({
                endPoint: endpoints.shared.sendChatNotification,
                data: {
                    senderId: currentUserId,
                    receiverId: opposingId,
                    title: loginUser?.profileInfo?.firstName + " " + loginUser?.profileInfo?.lastName,
                    message: message || "You have received a new chat message",
                    notificationType: "CHAT_NOTIFICATION",
                    otherData: {
                        isClient: userType,
                        theadId: theadID
                    }
                },
                success: msg => {
                    console.log(msg)
                },
                failure: e => {
                    console.log(e)
                }
            }))
        } catch (error) {
            console.log("Error sending push notification: ", error);
        }
    };

    // Send the message
    const onSendMessage = async (messages = []) => {
        const { text } = messages[0];
        sendPushNotification(text);

        await addMessageToChatList(messages[0]);

        await addMessageToChatSession(messages[0]);
    };

    // To pour message to chat list
    const addMessageToChatList = async message => {
        const { _id, createdAt, text, user } = message;

        await firestore().collection("chats").add({
            _id,
            createdAt,
            text,
            user,
            read: false,
            gigId,
            userId: studentId,
            client_id: client_id,
            thredID: theadID,
        });
    };

    // To Update latest message and add unread count to chat session
    const addMessageToChatSession = async message => {
        const { text } = message;

        setTimeout(async () => {
            await firestore()
                .collection("chatSession")
                .where("theadId", "==", theadID)
                .get()
                .then(response => {
                    response.docs.map(doc => {
                        const data = doc.data();
                        const newData = { ...data };
                        let chatCount = ~~newData[opposingId].unread;

                        (newData.lastMessage = text),
                            (newData.createdAt = new Date()),
                            (newData.isRead = false),
                            (newData[opposingId].unread = chatCount + 1),
                            doc.ref.update(newData);
                    });
                })
                .catch(err => {
                    console.log("🚀 ~ onSendMessage ~ theadID:", err);
                });
        }, 400);
    };

    const renderChat = useCallback(() => {
        return (
            <GiftedChat
                messages={chats}
                onSend={onSendMessage}
                showUserAvatar={profilePicture != ""}
                user={{
                    _id: currentUserId,
                    avatar: profilePicture || constants.defaultProfilePic,
                }}
                textInputStyle={{
                    borderRadius: 15,
                    borderWidth: 1,
                    borderStyle: "solid",
                    borderColor: "#9c9c9c",
                }}
                textInputProps={{
                    textAlignVertical: "center",
                }}
                renderBubble={props => {
                    return (
                        <Bubble
                            {...props}
                            wrapperStyle={{
                                right: {
                                    marginTop: 5,
                                    marginBottom: 5,
                                    borderTopLeftRadius: 11,
                                    borderTopRightRadius: 11,
                                    borderBottomLeftRadius: 11,
                                    borderBottomRightRadius: 0,
                                    backgroundColor: "rgba(0, 0, 0, 0.72)",
                                    marginLeft: 60,
                                    minHeight: 20,
                                    justifyContent: "flex-end",
                                },
                                left: {
                                    marginTop: 5,
                                    marginBottom: 5,
                                    marginRight: 60,
                                    minHeight: 20,
                                    justifyContent: "flex-end",
                                    borderTopLeftRadius: 15,
                                    borderTopRightRadius: 15,
                                    borderBottomLeftRadius: 0,
                                    borderBottomRightRadius: 15,
                                    backgroundColor: "#FFF",
                                    ...Platform.select({
                                        ios: {
                                            shadowColor: "#000",
                                            shadowOffset: {
                                                width: 0,
                                                height: 0,
                                            },
                                            shadowOpacity: 0.14,
                                            shadowRadius: 5,
                                        },
                                        android: {
                                            elevation: 5,
                                        },
                                    }),
                                },
                            }}
                        />
                    );
                }}
                renderMessage={props => {
                    return (
                        <Message
                            {...props}
                            containerStyle={{ paddingRight: 100 }}
                        />
                    );
                }}
                renderTime={props => {
                    return (
                        <>
                            <Time
                                {...props}
                                timeTextStyle={{ fontFamily: "Sk-Modernist" }}
                            />
                            {props.position !== "left" && (
                                <Svg
                                    style={{}}
                                    width={20}
                                    height={20}
                                    viewBox="0 0 20 21"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <G
                                        fill={
                                            props.currentMessage?.read
                                                ? "#F0615A"
                                                : "#6e6e6e"
                                        }
                                    >
                                        <Path d="M14.894 7.052a.811.811 0 10-1.148-1.147l-7.539 7.54-3.483-3.483a.811.811 0 00-1.147 1.147l4.056 4.056a.811.811 0 001.148 0l8.113-8.113zM18.95 7.052a.811.811 0 00-1.147-1.147l-7.543 7.543a.811.811 0 00-1.077 1.21l.507.507a.811.811 0 001.147 0l8.113-8.113z" />
                                        <Path d="M7.288 10.469l-.507-.507a.811.811 0 00-1.148 1.147l.508.507a.811.811 0 001.147-1.147z" />
                                    </G>
                                </Svg>
                            )}
                        </>
                    );
                }}
                renderMessageText={props => {
                    return (
                        <MessageText
                            {...props}
                            textStyle={{
                                left: {
                                    fontFamily: "MazzardRegular",
                                },
                                right: {
                                    fontFamily: "MazzardRegular",
                                },
                            }}
                            linkStyle={{
                                left: {
                                    fontFamily: "MazzardRegular",
                                },
                                right: {
                                    fontFamily: "MazzardRegular",
                                },
                            }}
                        />
                    );
                }}
                renderComposer={props => (
                    <Composer
                        {...props}
                        textInputStyle={{
                            borderRadius: 15,
                            borderWidth: 1,
                            borderStyle: "solid",
                            borderColor: "#9c9c9c",
                            marginLeft: 15,
                            marginRight: 15,
                            paddingBottom: 5,
                            paddingTop: 10,
                            paddingLeft: 17,
                        }}
                        composerHeight={props.composerHeight * 1.2 || 40}
                    />
                )}
            />
        );
    }, [chats]);

    return (
        <View style={{ flex: 1 }}>
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "flex-start",
                    alignItems: "center",
                }}
            >
                <Pressable onPress={viewProfile}>
                    <Image
                        source={
                            opposingPicture?.uri
                                ? opposingPicture
                                : route.params?.gig?.profilePicture?.uri
                                ? route.params?.gig?.profilePicture
                                : constants.defaultProfilePic
                        }
                        style={{
                            width: moderateScale(40),
                            height: moderateScale(40),
                            borderRadius: moderateScale(40) / 2,
                            borderWidth: 1,
                            borderColor: "#EC3229",
                            marginLeft: moderateScale(20),
                        }}
                    />
                </Pressable>
                <View style={{ marginLeft: 20, flexShrink: 1 }}>
                    <Pressable onPress={viewProfile}>
                        <Text
                            style={{
                                color: "#000",
                                fontFamily: "PoppinsRegular",
                                fontSize: 19,
                            }}
                        >
                            {userName || route.params?.name}
                        </Text>
                    </Pressable>
                    <Pressable onPress={viewGig}>
                        <Text
                            style={{
                                color: "#000",
                                fontFamily: "PoppinsRegular",
                                fontSize: 14,
                            }}
                        >
                            {gigTitle || route.params?.title}
                        </Text>
                    </Pressable>
                </View>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "flex-end",
                        flexGrow: 1,
                        marginRight: "2%",
                    }}
                >
                    {!authData.isClient &&
                        gig &&
                        gig.applyStatus != "completed" && (
                            <TouchableOpacity
                                onPress={() => {
                                    if (gig?.applyStatus === "scheduled") {
                                        Alert.alert(
                                            "This gig is already scheduled"
                                        );
                                    } else if (gig?.isUserApplied) {
                                        Alert.alert(
                                            "You have already applied for this gig"
                                        );
                                    } else {
                                        validateUserSetup(
                                            apply(gig || {}),
                                            navigation,
                                            authData,
                                            dispatch
                                        );
                                    }
                                }}
                            >
                                <LinearGradient
                                    colors={["#F26647", "#E91B1B"]}
                                    style={{
                                        borderRadius: 35,
                                        backgroundColor:
                                            "linear-gradient(122deg, 0%, 100%)",
                                        width: 35,
                                        height: 35,
                                        justifyContent: "center",
                                        alignItems: "center",
                                    }}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                >
                                    <Svg
                                        width={19}
                                        height={20}
                                        viewBox="0 0 19 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <G clipPath="url(#clip0_273_1983)">
                                            <Path
                                                d="M14.986 7.125a1.558 1.558 0 00-.747.002 1.83 1.83 0 00-.477-1 1.682 1.682 0 00-1.197-.5l-.063.002h-.008c-.262 0-.51.052-.738.147a1.424 1.424 0 00-.344-.551 1.726 1.726 0 00-1.324-.474h.006a2.968 2.968 0 10-4.164.577l.008 3.164a2.605 2.605 0 00-1.701.69c-.675.735-.675 1.875-.675 3.3v.855a4.295 4.295 0 001.665 3.282l.425.423c1.473 1.508 2.827 1.96 5.962 1.96 3.42 0 5.011-1.913 5.011-6.01v-2.98c0-.915-.261-2.519-1.639-2.887zm.451 2.79v3.076c0 4.002-1.531 4.822-3.823 4.822-3.088 0-4.038-.464-5.107-1.58l-.427-.44a3.15 3.15 0 01-1.33-2.451v-.873a3.975 3.975 0 01.354-2.482c.22-.157.512-.27.829-.285l.003.831v-.261l-.403 1.781a.221.221 0 00.403.18l1.188-1.439a.254.254 0 000-.108v-6.66l-.001-.047c0-.304.098-.584.264-.812a.606.606 0 01.474-.186c.25 0 .45.202.45.45V8.04a.594.594 0 001.188 0V6.472a.558.558 0 01.596-.534.5.5 0 01.592.489v1.612a.594.594 0 001.187 0v-.76a.534.534 0 01.596-.45.512.512 0 01.401.131c.12.153.19.35.19.562v.992a.594.594 0 00.599.587.605.605 0 00.589-.463.61.61 0 01.19-.324.32.32 0 01.265 0 1.64 1.64 0 01.733 1.574l.002-.008-.002.036z"
                                                fill="#fff"
                                            />
                                        </G>
                                        <Defs>
                                            <ClipPath id="clip0_273_1983">
                                                <Path
                                                    fill="#fff"
                                                    d="M0 0H19V20H0z"
                                                />
                                            </ClipPath>
                                        </Defs>
                                    </Svg>
                                </LinearGradient>
                            </TouchableOpacity>
                        )}
                    {/* <TouchableOpacity onPress={() => alert("other info")}>
                        <View
                            style={{
                                borderRadius: 35,
                                width: 35,
                                height: 35,
                                marginLeft: 10,
                                borderWidth: 1,
                                borderStyle: "solid",
                                borderColor: "rgba(0, 0, 0, 0.28)",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
                            <Svg
                                width={18}
                                height={18}
                                viewBox="0 0 18 18"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <G fill="#000" stroke="#000" strokeWidth={0.5}>
                                    <Path d="M9.846 4.615a.846.846 0 11-1.693 0 .846.846 0 011.693 0zM9.846 9a.846.846 0 11-1.693 0 .846.846 0 011.693 0zM9.846 13.02a.846.846 0 11-1.693 0 .846.846 0 011.693 0z" />
                                </G>
                            </Svg>
                        </View>
                    </TouchableOpacity> */}
                </View>
            </View>

            {renderChat()}
        </View>
    );
}
