import * as React from "react";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";
import { StatusBar, View, Image, Text, Pressable } from "react-native";
import TouchableOpacity from "./TouchableOpacityReplacement";
import { LinearGradient } from "expo-linear-gradient";
import { GiftedChat } from "react-native-gifted-chat";
import * as Font from "expo-font";

export default function UserChat({navigation, route}) {
    const [isReady, setIsReady] = React.useState(false);

    React.useEffect(() => {
        const loadDependencies = async () => {
            await Font.loadAsync({
                "MazzardRegular": require("./assets/MazzardRegular.otf"),
                "MazzardBold1": require("./assets/MazzardBold1.otf"),
                "MazzardBold2": require("./assets/MazzardBold2.otf"),
                "MazzardBold3": require("./assets/MazzardBold3.otf"),
                "PoppinsRegular": require("./assets/PoppinsRegular.ttf"),
                "PoppinsBold": require("./assets/PoppinsBold.ttf"),
                "Sk-Modernist": require("./assets/Sk-Modernist-Regular.otf")
            });
            setIsReady(true);
        };
        loadDependencies();
    }, []);

    
    const [messages, setMessages] = React.useState([]);
    const insets = useSafeAreaInsets();

    var d = new Date();
    d.setDate(d.getDate() - 5);

    React.useEffect(() => {
        setMessages([
            {
                _id: 7,
                text: 'Lorem ipsum dolor sit amet, consect adipiscing elit. Volutpat lacus pretium enim lacus sit amet at lectus amet.',
                createdAt: new Date(new Date().setDate(new Date().getDate()-1)),
                read: false,
                user: {
                    _id: 1,
                    name: 'React Native',
                    avatar: 'https://avatars.githubusercontent.com/u/388375?v=4',
                },
            },
            {
                _id: 6,
                text: 'Lorem ipsum dolor sit amet, consect adipiscing elit. Volutpat lacus pretium enim lacus sit amet at lectus amet.',
                createdAt: new Date(new Date().setDate(new Date().getDate()-2)),
                read: false,
                user: {
                    _id: 1,
                    name: 'React Native',
                    avatar: 'https://avatars.githubusercontent.com/u/388375?v=4',
                },
            },
            {
                _id: 5,
                text: 'Lorem ipsum dolor sit amet, consect adipiscing elit. Volutpat lacus pretium enim lacus sit amet at lectus amet.',
                createdAt: new Date(new Date().setDate(new Date().getDate()-3)),
                read: false,
                user: {
                    _id: 1,
                    name: 'React Native',
                    avatar: 'https://avatars.githubusercontent.com/u/388375?v=4',
                },
            },
            {
                _id: 4,
                text: 'Lorem ipsum dolor sit amet, consect adipiscing elit. Volutpat lacus pretium enim lacus sit amet at lectus amet.',
                createdAt: new Date(new Date().setDate(new Date().getDate()-4)),
                read: false,
                user: {
                    _id: 2,
                    name: 'React Native',
                    avatar: 'https://www.npmjs.com/npm-avatar/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdmF0YXJVUkwiOiJodHRwczovL3MuZ3JhdmF0YXIuY29tL2F2YXRhci9mNGUxNGY0ZjQxZGIyODVjMjIzMjM3NTk2MmMzZGNmNj9zaXplPTEwMCZkZWZhdWx0PXJldHJvIn0.Ws5aXDEKuzFhAGx97R8s_5mYVWChLwTqLLPqIC7sPM4',
                }
            },
            {
                _id: 3,
                text: 'Lorem ipsum dolor sit amet, consect adipiscing elit. Volutpat lacus pretium enim lacus sit amet at lectus amet.',
                createdAt: new Date(new Date().setDate(new Date().getDate()-5)),
                read: true,
                user: {
                    _id: 1,
                    name: 'React Native',
                    avatar: 'https://avatars.githubusercontent.com/u/388375?v=4',
                },
            },
            {
                _id: 2,
                text: 'Lorem ipsum dolor sit amet, consect adipiscing elit. Volutpat lacus pretium enim lacus sit amet at lectus amet.',
                createdAt: new Date(new Date().setDate(new Date().getDate()-6)),
                read: true,
                user: {
                    _id: 1,
                    name: 'React Native',
                    avatar: 'https://avatars.githubusercontent.com/u/388375?v=4',
                },
            },
            {
                _id: 1,
                text: 'Lorem ipsum dolor sit amet, consect adipiscing elit. Volutpat lacus pretium enim lacus sit amet at lectus amet.',
                createdAt: new Date(new Date().setDate(new Date().getDate()-7)),
                read: true,
                user: {
                    _id: 1,
                    name: 'React Native',
                    avatar: 'https://avatars.githubusercontent.com/u/388375?v=4',
                },
            }
        ])
    }, [])

    const onSend = React.useCallback((messages=[]) => {
        setMessages(previousMessages =>
            GiftedChat.append(previousMessages, messages)
        )
    }, [])

    if (!isReady) {
        return null;
    }

    return (
        <>
            <StatusBar barStyle={"dark-content"} />
            <SafeAreaView style={{justifyContent: "space-between"}}>
                <View style={{width: "100%", height: 75, position: "absolute", top: insets.top, flex: 1, flexDirection: "row", justifyContent: "flex-start", alignItems: "center"}}>
                    <Pressable onPress={() => alert("go back")}>
                        <Svg style={{marginLeft: 25}} width={8} height={13} viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <Path fillRule="evenodd" clipRule="evenodd" d="M7.707 11.994a1.104 1.104 0 01-1.414 0l-6-5.25a.8.8 0 010-1.238l6-5.25a1.104 1.104 0 011.414 0 .8.8 0 010 1.238L2.414 6.125l5.293 4.631a.8.8 0 010 1.238z" fill="#000" />
                        </Svg>
                    </Pressable>
                    <Image source={{uri: "https://b5bb-98-42-210-112.ngrok-free.app/photo.png"}} style={{width: 47.143, height: 47.143, borderRadius: 47.143, borderWidth: 2, borderColor: "#EC3229", marginLeft: 30}}></Image>
                    <View style={{marginLeft: 20}}>
                        <Text style={{color: "#000", fontFamily: "PoppinsRegular", fontSize: 19, fontWeight: 500}}>Cody Fisher</Text>
                        <Text style={{color: "#000", fontFamily: "PoppinsRegular", fontSize: 13, fontWeight: 500}}>Presentation Gig</Text>
                        {/* <View style={{flexDirection: "row", justifyContent: "flex-start", alignItems: "center", marginTop: 3}}>
                            <View style={{width: 7.302, height: 7.302, borderRadius: 7.302, backgroundColor: "#13C545"}}></View>
                            <Text style={{color: "#6E5541", fontFamily: "Sk-Modernist", fontSize: 12, fontWeight: 400, marginLeft: 5}}>Online</Text>
                        </View> */}
                        <View style={{flexDirection: "row", justifyContent: "flex-start", alignItems: "center", marginTop: 3}}>
                            <View style={{width: 7.302, height: 7.302, borderRadius: 7.302, backgroundColor: "#7d7d7d"}}></View>
                            <Text style={{color: "#6E5541", fontFamily: "Sk-Modernist", fontSize: 12, fontWeight: 400, marginLeft: 5}}>Offline</Text>
                        </View>
                    </View>
                    <View style={{ position: "absolute", right: 0, flexDirection: "row", justifyContent: "flex-start", alignItems: "center", right: 25 }}>
                        <TouchableOpacity onPress={() => alert("review and apply")}>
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
                        </TouchableOpacity>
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
                    onSend={messages => onSend(messages)}
                    showUserAvatar={true}
                    user={{
                        _id: 1,
                        avatar: 'https://avatars.githubusercontent.com/u/388375?v=4'
                    }}
                />
            </SafeAreaView>
        </>
    );
}