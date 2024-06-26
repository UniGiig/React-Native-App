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

    const messageList = useSelector(state => state.auth.messageList);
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

    // useEffect(() => {
    //     function onResult(querySnapshot) {
    //         console.log("Test Inbox");
    //         let chatArray = [];
    //         querySnapshot.forEach(documentSnapshot => {
    //             let spanshotData = documentSnapshot?.data();
    //             if (spanshotData) {
    //                 chatArray?.push(spanshotData);
    //             }
    //             chatArray.sort(function (a, b) {
    //                 return b.createdAt - a.createdAt;
    //             });
    //             setData(chatArray);
    //         });
    //     }
    //     function onError(error) {
    //         console.log(error);
    //     }

    //     const unsubscribe = firestore()
    //         .collection("chatSession")
    //         .where("userId", "==", userId)
    //         .orderBy("lastMessage", "desc")
    //         .onSnapshot(onResult, onError);
    //     return () => unsubscribe();
    // }, []);

    const refresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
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
            <FlatList
                data={messageList}
                extraData={messageList}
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
                keyExtractor={item => item.theadId}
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
