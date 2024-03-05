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

export default function InboxScreen({ navigation }) {
    const token = useSelector(state => state.auth.token);

    const [data, setData] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const userId = useSelector(state => state.auth.tokenData._id);
    // console.log(JSON.stringify(userIds))
    const userType = useSelector(state => state.auth.isClient);

    async function getChatList() {
        console.log(typeof userId, userId);
        const docRef = await firestore()
            .collection("chatSession")
            .where("client_id", "==", userId)
            .orderBy("lastMessage", "desc")
            .get();

        const temp = docRef.docs.map(doc => doc.data());
        setData(temp);
        console.log("------");
    }
    useEffect(() => {
        getChatList();
    }, []);

    const refresh = () => {
        setRefreshing(true);
        getChatList().then(() => setRefreshing(false));
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                renderItem={({ item }) => (
                    <Job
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
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "white",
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
