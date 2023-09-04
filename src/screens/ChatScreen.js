import { useState, useCallback, useEffect } from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";
import { View, Image, Text } from "react-native";
import TouchableOpacity from "../components/TouchableOpacity";
import { LinearGradient } from "expo-linear-gradient";
import { Bubble, Composer, GiftedChat, Message, MessageText, Time } from "react-native-gifted-chat";
import firestore from '@react-native-firebase/firestore';
import { useDispatch, useSelector } from "react-redux";
import { apply, validateUserSetup } from "../utils/handleSetup";
import moment from "moment";


export default function ChatScreen({ navigation, route }) {
    console.log(JSON.stringify(route.params));
    alert()
    //   const  {gigId,gigTitle,client_id,"user_id"}
    const gigId = route?.params?.gigId;
    // const userName = route?.params?.userName || "Cody Fisher";
    // const gigTitle = route?.params?.gigTitle || "Category Gig";
    const authData = useSelector(state => state.auth)
    const currentUserId = useSelector(state => state.auth.tokenData._id)
    const profile = useSelector(state => state.auth.profileInfo)


    const gigTitleClient = useSelector(state => state.clientData.items?.[gigId]?.title)
    const userNames = useSelector(state => state.clientData.applicants?.[gigId])

    let userId;
    let userName;
    let gigTitle;
    if (authData.isClient) {
        userId = route?.params?.userId;
        console.log('x');
        console.log(userNames);
        console.log(userId);
        userName = userNames?.find(user => user._id == userId)?.firstName || "Cody Fisher"
        gigTitle = gigTitleClient || "Category Gig"
    } else {
        userId = currentUserId;
        userName = route?.params?.userName || "Cody Fisher";
        gigTitle = route?.params?.gigTitle || "Category Gig";
    }

    const baseChatId = (gigId && userId) ? `${gigId}|${userId}` : null;
    const baseDoc = baseChatId && firestore().collection('chats').doc(baseChatId)
    const sessionDoc = firestore().collection('chatSession').doc(baseChatId)

    const [collectionRef, setCollectionRef] = useState(baseDoc?.collection("chats"))
    const [chatSessionRef, setSession] = useState(baseDoc?.collection("chatSession"))

    const [messages, setMessages] = useState([])

    const dispatch = useDispatch()

    useEffect(async () => {
        // console.log('effect 1')
        // const baseChatId = `${route.params.client_id}_${route.params.user_id}`;

        //     const baseDoc = await firestore().doc('chats/' + baseChatId)
        //     baseDoc.set({})
        //     setCollectionRef(baseDoc.collection("chats"))
        //     const chatSession = await firestore().doc('chatSession/' + baseChatId)


        //     chatSession.set({
        //         "gigId":gigId,
        //         "lastMessage":"",
        //         "userId":route.params.client_id,
        //         "client_id":route.params.client_id,
        //         [route.params.client_id]:{
        //             profilePicture:"",
        //         },
        //         [route.params.client_id]:{
        //             profilePicture:route.params.profilePicture,
        //         }

        //     })


        //     setSession(chatSession.collection("chatSession"))

        console.log('effect 1')
        const baseChatId = `${route.params.client_id}_${route.params.user_id}`;
        try {
            const baseDoc = await firestore().doc('chats/' + baseChatId)
            baseDoc.set({})
            setCollectionRef(baseDoc)
        } catch (error) {
            console.error('Firestore Error:', error);
        }


        try {

            const chatSessionDocRef = await firestore().doc(`chatSession/${baseChatId}`);

            const data = {
                "gigId": gigId,
                "lastMessage": "",
                "userId": route.params.user_id,
                "client_id": route.params.client_id,
                "des":route.params.des,
                "title":route.params.title,
                "name":route.params.name,
                [route.params.user_id]: {
                    profilePicture: "https://unigiig.s3.us-west-1.amazonaws.com/profilePics/64c9e08fdfd0a366509359e7.png",
                },
                [route.params.client_id]: {
                    profilePicture: route.params.profilePicture,
         
                   
              
                },
                theadId:baseChatId
                

            }
            await chatSessionDocRef.set(data)


            setSession(chatSessionDocRef)
            // Perform Firestore operations here
        } catch (error) {
            console.error('Firestore Error:', error);
        }

    }, [])

    // Recieve data
    useEffect(() => {
        console.log('effect 2')
        // console.log(collectionRef.path);
        const unsubscribe = firestore().collection("chats").orderBy('createdAt', 'desc').onSnapshot(querySnapshot => {

            const newMessages = querySnapshot?.docs.map(doc => ({
                data: doc.data(),
                _id: doc.data()._id,
                createdAt: doc.data().createdAt.toDate(),
                text: doc.data().text,
                user: doc.data().user,
            }))
            console.log("=========")
            console.log(newMessages)
            setMessages(
                [...newMessages]
            );
        })
        return unsubscribe;
    }, [collectionRef]);

    // Send the message
    const onSend = useCallback  ( async (messages = [])  =>  {
        const baseChatId = `${route.params.client_id}_${route.params.user_id}`;
        setMessages(previousMessages =>
            GiftedChat.append(previousMessages, messages)
        );

        const { _id, createdAt, text, user } = messages[0];
        firestore().collection('chats')
        .add({
            _id,
            createdAt,
            text,
            user,
            read: false, 
            "gigId": gigId,
            "userId": route.params.user_id,
            "client_id": route.params.client_id,
            "thredID":baseChatId
            
        });

       
        
        firestore()
  .collection('chatSession')
  .doc(baseChatId)
  .update({
    "lastMessage": text,
    "createdAt":new Date(),
    "isRead":false
})
  .then(() => {
    console.log('User updated!');
  });
  
    }, [collectionRef]);

    return (

        <View style={{ flex: 1 }}>
            <View style={{ width: "100%", height: 75, flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                <Image source={{ uri: route.params.profilePicture }} style={{ width: 47.143, height: 47.143, borderRadius: 47.143, borderWidth: 2, borderColor: "#EC3229", marginLeft: 30 }} />
                <View style={{ marginLeft: 20 }}>
                    <Text style={{ color: "#000", fontFamily: "PoppinsRegular", fontSize: 19, fontWeight: 500 }}>{route.params.name}</Text>
                    {/* <Text>{userId}</Text> */}
                    <Text style={{ color: "#000", fontFamily: "PoppinsRegular", fontSize: 15, fontWeight: 500 }}>{route.params.title}</Text>
                    <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center", marginTop: 3 }}>
                        <View style={{ width: 7.302, height: 7.302, borderRadius: 7.302, backgroundColor: "#7d7d7d" }}></View>
                        <Text style={{ color: "#6E5541", fontFamily: "Sk-Modernist", fontSize: 12, fontWeight: 400, marginLeft: 5 }}>Offline</Text>
                    </View>
                    {/* <Text>{gigId}</Text> */}
                </View>
                <View style={{ flexDirection: "row", justifyContent: "flex-end", flexGrow: 1, marginRight: '2%' }}>
                    {!authData.isClient && <TouchableOpacity onPress={() => validateUserSetup(apply(gigId), navigation, authData, dispatch)}>
                        <LinearGradient colors={["#F26647", "#E91B1B"]} style={{ borderRadius: 35, backgroundColor: "linear-gradient(122deg, 0%, 100%)", width: 35, height: 35, justifyContent: "center", alignItems: "center" }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                            <Svg width={19} height={20} viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <G clipPath="url(#clip0_273_1983)">
                                    <Path d="M14.986 7.125a1.558 1.558 0 00-.747.002 1.83 1.83 0 00-.477-1 1.682 1.682 0 00-1.197-.5l-.063.002h-.008c-.262 0-.51.052-.738.147a1.424 1.424 0 00-.344-.551 1.726 1.726 0 00-1.324-.474h.006a2.968 2.968 0 10-4.164.577l.008 3.164a2.605 2.605 0 00-1.701.69c-.675.735-.675 1.875-.675 3.3v.855a4.295 4.295 0 001.665 3.282l.425.423c1.473 1.508 2.827 1.96 5.962 1.96 3.42 0 5.011-1.913 5.011-6.01v-2.98c0-.915-.261-2.519-1.639-2.887zm.451 2.79v3.076c0 4.002-1.531 4.822-3.823 4.822-3.088 0-4.038-.464-5.107-1.58l-.427-.44a3.15 3.15 0 01-1.33-2.451v-.873a3.975 3.975 0 01.354-2.482c.22-.157.512-.27.829-.285l.003.831v-.261l-.403 1.781a.221.221 0 00.403.18l1.188-1.439a.254.254 0 000-.108v-6.66l-.001-.047c0-.304.098-.584.264-.812a.606.606 0 01.474-.186c.25 0 .45.202.45.45V8.04a.594.594 0 001.188 0V6.472a.558.558 0 01.596-.534.5.5 0 01.592.489v1.612a.594.594 0 001.187 0v-.76a.534.534 0 01.596-.45.512.512 0 01.401.131c.12.153.19.35.19.562v.992a.594.594 0 00.599.587.605.605 0 00.589-.463.61.61 0 01.19-.324.32.32 0 01.265 0 1.64 1.64 0 01.733 1.574l.002-.008-.002.036z" fill="#fff" />
                                </G>
                                <Defs>
                                    <ClipPath id="clip0_273_1983">
                                        <Path fill="#fff" d="M0 0H19V20H0z" />
                                    </ClipPath>
                                </Defs>
                            </Svg>
                        </LinearGradient>
                    </TouchableOpacity>}
                    <TouchableOpacity onPress={() => alert("other info")}>
                        <View style={{ borderRadius: 35, width: 35, height: 35, marginLeft: 10, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.28)", justifyContent: "center", alignItems: "center" }}>
                            <Svg width={18} height={18} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <G fill="#000" stroke="#000" strokeWidth={0.5}>
                                    <Path d="M9.846 4.615a.846.846 0 11-1.693 0 .846.846 0 011.693 0zM9.846 9a.846.846 0 11-1.693 0 .846.846 0 011.693 0zM9.846 13.02a.846.846 0 11-1.693 0 .846.846 0 011.693 0z" />
                                </G>
                            </Svg>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
            <GiftedChat
                messages={messages}
                onSend={onSend}
                showUserAvatar={true}
                user={{
                    _id: currentUserId || 1,
                    avatar: 'https://avatars.githubusercontent.com/u/388375?v=4'
                }}
                textInputStyle={{
                    borderRadius: 15,
                    borderWidth: 1,
                    borderStyle: "solid",
                    borderColor: "#9c9c9c",
                    // marginLeft: 15,
                    // marginRight: 15,
                    // marginBottom: -5,
                    // paddingTop: 17,
                    // paddingLeft: 17
                }}
                textInputProps={{
                    textAlignVertical: "center"
                }}
                renderBubble={props => {
                    return (<Bubble {...props} wrapperStyle={{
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
                            justifyContent: 'flex-end',
                        },
                        left: {
                            marginTop: 5,
                            marginBottom: 5,
                            marginRight: 60,
                            minHeight: 20,
                            justifyContent: 'flex-end',
                            borderTopLeftRadius: 15,
                            borderTopRightRadius: 15,
                            borderBottomLeftRadius: 0,
                            borderBottomRightRadius: 15,
                            backgroundColor: "#FFF",
                            ...Platform.select({
                                ios: {
                                    shadowColor: "#000", shadowOffset: {
                                        width: 0, height: 0
                                    }, shadowOpacity: 0.14, shadowRadius: 5
                                }, android: {
                                    elevation: 5
                                }
                            })
                        }
                    }} />)
                }}
                renderMessage={props => {
                    return (
                        <Message {...props} containerStyle={{ paddingRight: 100 }} />
                    )
                }}
                renderTime={props => {
                    return (
                        <>
                            <Time {...props} timeTextStyle={{ fontFamily: "Sk-Modernist" }} />
                            {props.position !== "left" &&
                                <Svg style={{}} width={20} height={20} viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <G fill={props.currentMessage.read ? "#F0615A" : "#6e6e6e"}>
                                        <Path d="M14.894 7.052a.811.811 0 10-1.148-1.147l-7.539 7.54-3.483-3.483a.811.811 0 00-1.147 1.147l4.056 4.056a.811.811 0 001.148 0l8.113-8.113zM18.95 7.052a.811.811 0 00-1.147-1.147l-7.543 7.543a.811.811 0 00-1.077 1.21l.507.507a.811.811 0 001.147 0l8.113-8.113z" /><Path d="M7.288 10.469l-.507-.507a.811.811 0 00-1.148 1.147l.508.507a.811.811 0 001.147-1.147z" />
                                    </G>
                                </Svg>}
                        </>
                    )
                }}
                renderMessageText={props => {
                    return (
                        <MessageText {...props} textStyle={{
                            left: {
                                fontFamily: "MazzardRegular",
                            },
                            right: {
                                fontFamily: "MazzardRegular",
                            }
                        }} linkStyle={{
                            left: {
                                fontFamily: "MazzardRegular",
                            },
                            right: {
                                fontFamily: "MazzardRegular",
                            }
                        }} />
                    )
                }}

                renderComposer={props => (
                    <Composer {...props} textInputStyle={{
                        borderRadius: 15,
                        borderWidth: 1,
                        borderStyle: "solid",
                        borderColor: "#9c9c9c",
                        marginLeft: 15,
                        marginRight: 15,
                        paddingBottom: 5,
                        paddingTop: 10,
                        paddingLeft: 17
                    }} composerHeight={props.composerHeight * 1.2 || 40} />
                )}
            />

        </View>
    );
}