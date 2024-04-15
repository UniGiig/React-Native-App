// /@ts-check
import { Text, TextInput, View, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import Svg, { Path } from "react-native-svg";
import { useDispatch, useSelector } from "react-redux";
import firestore from "@react-native-firebase/firestore";
import Job from "../../components/InboxJob";
import { moderateScale } from "../../constants/responsive";
import {
    updateProfileInfo,
    updateProfileInfoIfNessacary,
} from "../../redux/reducers/authReducer";
import { useIsFocused } from "@react-navigation/native";

export default function InboxScreen({ navigation }) {
    const userId = useSelector(state => state.auth.tokenData._id);
    const userType = useSelector(state => state.auth.isClient);
    const dispatch = useDispatch();
    const isFocused = useIsFocused();
    const [data, setData] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    async function getChatList() {
        const docRef = await firestore()
            .collection("chatSession")
            .where("userId", "==", userId)
            .get();
        const temp = docRef.docs.map(doc => doc.data());
        setData(temp);
    }

    useEffect(() => {
        function onResult(querySnapshot) {
            let chatArray = [];
            querySnapshot.forEach(documentSnapshot => {
                let spanshotData = documentSnapshot?.data();
                if (spanshotData) {
                    chatArray?.push(spanshotData);
                }
                chatArray.sort(function (a, b) {
                    return b.createdAt - a.createdAt;
                });
                setData(chatArray);
            });
        }
        function onError(error) {
            console.log(error);
        }

        const unsubscribe = firestore()
            .collection("chatSession")
            .where("userId", "==", userId)
            .orderBy("lastMessage", "desc")
            .onSnapshot(onResult, onError);

        // const unsubscribe = firestore()
        //     .collection("chatSession")
        //     .where("userId", "==", userId)
        //     .onSnapshot(onResult, onError);
        return unsubscribe;
    }, [isFocused]);

    // useEffect(() => {
    //     getChatList();
    // }, [isFocused]);

    const refresh = () => {
        setRefreshing(true);
        // getChatList().then(() => setRefreshing(false));
    };

    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            dispatch(updateProfileInfo);
            dispatch(updateProfileInfoIfNessacary);
        });
        return unsubscribe;
    }, [navigation]);

    return (
        <View style={{ flex: 1 }}>
            {/* <Text
                style={{
                    color: "#263238",
                    marginTop: "8%",
                    fontFamily: "Mazzard",
                    fontSize: 22,
                    fontStyle: "normal",
                    //////fontWeight: "700",
                    lineHeight: 34,
                    letterSpacing: 0.22,
                    marginLeft: "8%",
                }}
            >
                Inbox
            </Text> */}

            {/* <View>
                <TextInput
                    style={{
                        alignSelf: "center",
                        paddingLeft: 45,
                        display: "flex",
                        fontSize: 13,
                        fontStyle: "normal",
                        //////fontWeight: "400",
                        letterSpacing: -0.08,
                        marginTop: "6%",
                        borderWidth: 1,
                        borderColor: "rgba(0,0,0,0.49)",
                        backgroundColor: "#FFF",
                        borderRadius: 7,
                        width: 346,
                        height: 50,
                    }}
                    placeholder="Search"
                />

                <Svg
                    width={22}
                    height={20}
                    viewBox="0 0 22 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft: "12%", marginTop: "-8.5%" }}
                >
                    <Path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M.894 8.75C.894 4.378 4.697.833 9.387.833c4.691 0 8.494 3.545 8.494 7.917 0 1.886-.708 3.618-1.889 4.978l3.284 3.06c.35.326.35.854 0 1.18a.94.94 0 01-1.264 0l-3.284-3.062c-1.46 1.101-3.317 1.76-5.34 1.76-4.691 0-8.494-3.544-8.494-7.916zM9.387 2.5c-3.703 0-6.705 2.798-6.705 6.25S5.684 15 9.387 15c3.704 0 6.706-2.798 6.706-6.25S13.09 2.5 9.387 2.5zm-3.16 2.887a4.628 4.628 0 013.16-1.22c1.234 0 2.353.467 3.161 1.22.35.325.35.853 0 1.179a.94.94 0 01-1.264 0 2.772 2.772 0 00-1.897-.733c-.74 0-1.41.28-1.896.733a.94.94 0 01-1.265 0 .794.794 0 010-1.179z"
                        fill="#000"
                        fillOpacity={0.4}
                    />
                </Svg>
            </View> */}

            <FlatList
                data={data}
                extraData={data}
                renderItem={({ item }) => (
                    <Job
                        data={item}
                        navigation={navigation}
                        userId={userId}
                        isClient={userType}
                        isChat={true}
                    />
                )}
                style={{ marginTop: "10%" }}
                keyExtractor={item => item._id}
                contentContainerStyle={{
                    alignItems: "center",
                    marginHorizontal: moderateScale(40),
                }}
                refreshing={refreshing}
                onRefresh={refresh}
            />
        </View>
    );
}
