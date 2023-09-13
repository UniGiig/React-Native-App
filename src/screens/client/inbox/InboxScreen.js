import firestore from "@react-native-firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, Text, TextInput, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useSelector } from "react-redux";
import Job from "../../../components/InboxJob";
import {
    fontSize,
    moderateScale,
    verticalScale,
} from "../../../constants/responsive";

export default function InboxScreen({ navigation }) {
    const token = useSelector((state) => state.auth.token);

    const [data, setData] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const userId = useSelector((state) => state.auth.tokenData._id);
    const userIds = useSelector((state) => state.auth);
    // console.log(JSON.stringify(userIds))
    const userType = useSelector((state) => state.auth.isClient);
    const reduxGigs = useSelector((state) => state.clientData.items);

    async function getChatList() {

        console.log(typeof userId, userId);
        const docRef = await firestore()
            .collection("chatSession")
            .where("client_id", "==", userId)
            .get();

        const temp = docRef.docs.map(doc => doc.data())
        setData(temp);
        console.log("------");
    }
    useEffect(() => {
        getChatList();
    }, []);

    useEffect(() => {}, [token]);

    const refresh = () => {
        setRefreshing(true);
        getChatList().then(() => 
            setRefreshing(false)
        );
    };

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: "white",
                paddingHorizontal: moderateScale(30),
            }}
        >
            <Text
                style={{
                    color: "#263238",
                    fontFamily: "Mazzard",
                    fontSize: moderateScale(22),
                    fontStyle: "normal",
                    fontWeight: 700,
                    lineHeight: 34,
                    letterSpacing: 0.22,
                    marginTop: verticalScale(10),
                    marginBottom: verticalScale(13),
                }}
            >
                Inbox
            </Text>

            <View
                style={{
                    borderWidth: 1,
                    borderColor: "rgba(0,0,0,0.49)",
                    backgroundColor: "#FFF",
                    borderRadius: 7,
                    alignItems: "center",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    height: verticalScale(40),
                }}
            >
                <Svg
                    width={22}
                    height={20}
                    viewBox="0 0 22 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft: moderateScale(10) }}
                >
                    <Path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M.894 8.75C.894 4.378 4.697.833 9.387.833c4.691 0 8.494 3.545 8.494 7.917 0 1.886-.708 3.618-1.889 4.978l3.284 3.06c.35.326.35.854 0 1.18a.94.94 0 01-1.264 0l-3.284-3.062c-1.46 1.101-3.317 1.76-5.34 1.76-4.691 0-8.494-3.544-8.494-7.916zM9.387 2.5c-3.703 0-6.705 2.798-6.705 6.25S5.684 15 9.387 15c3.704 0 6.706-2.798 6.706-6.25S13.09 2.5 9.387 2.5zm-3.16 2.887a4.628 4.628 0 013.16-1.22c1.234 0 2.353.467 3.161 1.22.35.325.35.853 0 1.179a.94.94 0 01-1.264 0 2.772 2.772 0 00-1.897-.733c-.74 0-1.41.28-1.896.733a.94.94 0 01-1.265 0 .794.794 0 010-1.179z"
                        fill="#000"
                        fillOpacity={0.4}
                    />
                </Svg>

                <TextInput
                    style={{
                        flex: 1,

                        display: "flex",
                        fontSize: fontSize(13),
                        fontStyle: "normal",
                        marginHorizontal: moderateScale(10),
                    }}
                    placeholder="Search"
                />
            </View>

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
                keyExtractor={(item) => item.id}
                contentContainerStyle={{
                    alignItems: "center",
                    marginHorizontal: moderateScale(20),
                }}
                refreshing={refreshing}
                onRefresh={refresh}
            />
        </View>
    );
}
