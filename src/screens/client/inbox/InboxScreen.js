import firestore from "@react-native-firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useSelector } from "react-redux";
import Job from "../../../components/InboxJob";
import {
    fontSize,
    moderateScale,
    verticalScale,
} from "../../../constants/responsive";
import { useIsFocused } from "@react-navigation/native";

export default function InboxScreen({ navigation }) {
    const token = useSelector(state => state.auth.token);
    const isFocused = useIsFocused();
    const messageList = useSelector(state => state.auth.messageList);
    const [data, setData] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const userId = useSelector(state => state.auth.tokenData._id);
    const userType = useSelector(state => state.auth.isClient);

    // useEffect(() => {
    //     function onResult(querySnapshot) {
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
    //         .where("client_id", "==", userId)
    //         .orderBy("lastMessage", "desc")
    //         .onSnapshot(onResult, onError);
    //     return () => unsubscribe();
    // }, [isFocused]);

    const refresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    };

    const EmptyList = () => (
        <>
            <Text
                style={{
                    textAlign: "center",
                    fontFamily: "PoppinsBold",
                    color: "red",
                    fontSize: 20,
                    marginTop: 10,
                    marginBottom: 20,
                }}
            >
                Welcome to the chat board!!{" "}
            </Text>

            <Text
                style={{
                    fontSize: 18,
                    textAlign: "center",
                    marginHorizontal: 20,
                }}
            >
                Engage with any applicant to exchange information about the gig,
                learn about their experiences, and set a time.
            </Text>
        </>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={messageList}
                extraData={messageList}
                renderItem={({ item }) => (
                    <Job
                        key={item?.toString()}
                        data={item}
                        navigation={navigation}
                        userId={item.userId}
                        isClient={userType}
                    />
                )}
                style={{ marginTop: verticalScale(10) }}
                keyExtractor={item => item.id}
                contentContainerStyle={{
                    alignItems: "center",
                }}
                refreshing={refreshing}
                onRefresh={refresh}
                ListEmptyComponent={EmptyList}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        // backgroundColor: "white",
    },
    searchContainer: {
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.49)",
        backgroundColor: "#FFF",
        borderRadius: 7,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        height: verticalScale(40),
    },
    searchIcon: {
        marginLeft: moderateScale(10),
    },
    searchInput: {
        flex: 1,
        display: "flex",
        fontSize: fontSize(13), // Replace with your fontSize function
        fontStyle: "normal",
        marginHorizontal: moderateScale(10),
    },
    flatList: {
        marginTop: verticalScale(10),
    },
    flatListContainer: {
        alignItems: "center",
    },
});
