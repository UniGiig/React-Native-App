import {
    Text,
    TextInput,
    View,
    StyleSheet,
    Pressable,
    Image,
    SafeAreaView,
    ScrollView,
    Touchable,
    FlatList,
} from "react-native";
import React, { useEffect, useState } from "react";
import Svg, {
    Path,
    G,
    Rect,
    Circle,
    Defs,
    Pattern,
    Use,
    Ellipse,
    LinearGradient,
    Stop,
    ClipPath,
} from "react-native-svg";
import apis from "../../api_services/apis";
import { useDispatch, useSelector } from "react-redux";
import { endpoints } from "../../api_services/endpoints";
import { chat, validateUserSetup } from "../../utils/handleSetup";
import constants from "../../constants/constants";
import firestore from "@react-native-firebase/firestore";

export default function MyGigs({ navigation, route }) {
    const [selectedFilter, setSelectedFilter] = useState("Scheduled");
    const token = useSelector((state) => state.auth.token);

    const [refreshing, setRefreshing] = useState(false);

    const callApi = (cb) => {
        const finish = cb || (() => {});
        apis.getApiCall(
            endpoints.studentPast,
            "",
            token,
            async (data) => {
                console.log("first gig");
                // console.log(data.data[0].gigId)
                console.log(JSON.stringify(data.data.data.data));
                // const adjustedData = await Promise.all(data.data.data.data.map(async (item) => {

                //     return {
                //         ...item,
                //         ...item.gigId,
                //         date: new Date(item.gigId.dateTime),
                //         description: item.gigId.title,
                //         profilePic: item.gigId?.userId?.profilePicture ? { uri: item.gigId.userId.profilePicture } : constants.defaultProfilePic,
                //         name: item.gigId?.userId?.firstName
                //     }
                // }))

                setData([...data.data.data.data]);
                finish();
            },
            (error) => {
                finish();
            }
        );
    };

    useEffect(() => {
        callApi();
        // setData(contents)
    }, []);

    const contents = [
        {
            name: "Miekie K.",
            profilePic: require("../../../assets/Ellipse11126.png"),
            description: "Help me to do some presentations ready.",
            price: 45,
            duration: "03 Hours",
            date: new Date(),
            time: "09:00 AM PDT",
            address: "45 street XYZ, London",
            status: "scheduled",
        },
        {
            name: "William H.",
            profilePic: 30,
            description: "Need a yoga expert for me to do yoga.",
            price: 37,
            duration: "04 Hours",
            date: new Date(),
            time: "08:30 AM PDT",
            address: "45 street XYZ, London",
            status: "past",
        },
    ];

    const [data, setData] = useState([]);
    const filteredData = data.filter(
        (item) => item.status === selectedFilter.toLowerCase()
    );
    // alert(JSON.stringify(data[0]["status"]))

    return (
        <>
            <View
                style={{
                    ...Platform.select({
                        ios: {
                            shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 0.14,
                            shadowRadius: 5,
                        },
                        android: { elevation: 5 },
                    }),
                    width: "80%",
                    borderRadius: 8,
                    backgroundColor: "#FFF",
                    alignSelf: "center",
                    marginTop: "5%",
                }}
            >
                <View
                    style={{
                        flexDirection: "row",
                        width: "100%",
                        backgroundColor: "#FFF",
                        alignSelf: "center",
                        justifyContent: "center",
                    }}
                >
                    <Pressable
                        onPress={() => setSelectedFilter("Scheduled")}
                        style={[
                            styles.baseFilterView,
                            selectedFilter === "Scheduled"
                                ? styles.activeFilterView
                                : styles.inactiveFilterView,
                        ]}
                    >
                        <Text
                            style={[
                                styles.baseFilterText,
                                selectedFilter === "Scheduled"
                                    ? styles.activefilterText
                                    : styles.inactiveFilterText,
                            ]}
                        >
                            Scheduled
                        </Text>
                    </Pressable>

                    <Pressable
                        onPress={() => setSelectedFilter("Pending")}
                        style={[
                            styles.baseFilterView,
                            selectedFilter === "Pending"
                                ? styles.activeFilterView
                                : styles.inactiveFilterView,
                        ]}
                    >
                        <Text
                            style={[
                                styles.baseFilterText,
                                selectedFilter === "Pending"
                                    ? styles.activefilterText
                                    : styles.inactiveFilterText,
                            ]}
                        >
                            Applied
                        </Text>
                    </Pressable>

                    <Pressable
                        onPress={() => setSelectedFilter("Past")}
                        style={[
                            styles.baseFilterView,
                            selectedFilter === "Past"
                                ? styles.activeFilterView
                                : styles.inactiveFilterView,
                        ]}
                    >
                        <Text
                            style={[
                                styles.baseFilterText,
                                selectedFilter === "Past"
                                    ? styles.activefilterText
                                    : styles.inactiveFilterText,
                            ]}
                        >
                            Past
                        </Text>
                    </Pressable>
                </View>
            </View>

            <Text
                style={{
                    color: "#000",
                    fontFamily: "Poppins",
                    fontSize: 15,
                    fontStyle: "normal",
                    fontWeight: 700,
                    lineHeight: 24,
                    letterSpacing: -0.09,
                    textDecorationLine: "underline",
                    alignSelf: "center",
                    marginTop: "4%",
                }}
            >
                Total Gigs (2)
            </Text>

            <FlatList
                data={data}
                renderItem={({ item, index }) => {
                    if (selectedFilter === "Scheduled") {
                        return (
                            <GigsScheduled
                                data={item}
                                navigation={navigation}
                            />
                        );
                    } else {
                        return (
                            <GigsApplied
                                data={item}
                                navigation={navigation}
                                isPast={selectedFilter === "Past"}
                            />
                        );
                    }
                }}
                extraData={selectedFilter}
                refreshing={refreshing}
                onRefresh={() => {
                    // setData(contents)
                    setRefreshing(true);
                    callApi(() => setRefreshing(false));
                }}
            />
        </>
    );
}

function GigsScheduled({ data, navigation }) {
    const dispatch = useDispatch();
    const authData = useSelector((state) => state.auth);
    return (
        <View style={styles.container}>
            <View
                style={{ flexDirection: "row", justifyContent: "space-around" }}
            >
                <View
                    style={{
                        flexDirection: "row",
                        width: "80%",
                        borderRadius: 1,
                        marginTop: "3%",
                        marginLeft: "10%",
                        justifyContent: "space-between",
                        alignSelf: "flex-start",
                    }}
                >
                    <View style={{ width: "70%" }}>
                        <Pressable
                            onPress={(e) => {
                                navigation.navigate("View Gig", contents._id);
                            }}
                        >
                            <Text
                                style={{
                                    color: "rgba(0,0,0,0.81)",
                                    fontFamily: "Poppins",
                                    fontSize: 15,
                                    fontStyle: "normal",
                                    fontWeight: 700,
                                    lineHeight: 24,
                                    letterSpacing: -0.09,
                                }}
                            >
                                {data.title}
                            </Text>
                        </Pressable>

                        <View style={{ flexDirection: "row" }}>
                            <Text
                                style={{
                                    fontFamily: "Poppins",
                                    fontSize: 16,
                                    fontStyle: "normal",
                                    fontWeight: 700,
                                    lineHeight: 34,
                                    letterSpacing: 0.16,
                                    color: "rgba(238, 65, 49, 1)",
                                }}
                            >
                                ${data.price}/hr
                            </Text>

                            <Text
                                style={{
                                    color: "#263238",
                                    fontFamily: "Poppins",
                                    fontSize: 15,
                                    fontStyle: "normal",
                                    fontWeight: 400,
                                    lineHeight: 34,
                                    letterSpacing: 0.15,
                                    paddingLeft: "2%",
                                }}
                            >
                                {"  "}| {data.duration}
                            </Text>
                        </View>
                    </View>
                    <Pressable
                        onPress={(e) => {
                            navigation.navigate("Profile Screen");
                        }}
                        style={{ marginTop: "3%" }}
                    >
                        <Image
                            source={data.client.profilePicture}
                            style={{ width: 58, height: 58, borderRadius: 58 }}
                        />
                        <Text
                            style={{
                                color: "#000",
                                fontFamily: "Poppins",
                                fontSize: 13,
                                fontStyle: "normal",
                                fontWeight: 700,
                                lineHeight: 24,
                                letterSpacing: -0.078,
                            }}
                        >
                            {data.name}
                        </Text>
                    </Pressable>
                </View>

                <View style={{ paddingRight: "3%" }}>
                    <Image
                        src={data.profilePicture}
                        source={constants.defaultProfilePic}
                    />
                </View>
            </View>

            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    alignSelf: "flex-start",
                    marginLeft: "9%",
                }}
            >
                <Svg
                    width={17}
                    height={17}
                    viewBox="0 0 17 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    // style={{ marginLeft: "-79%", marginTop: "5%" }}
                >
                    <Path
                        d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                        fill="#000"
                    />
                </Svg>

                <Text
                    style={{
                        color: "#263238",
                        fontFamily: "Poppins",
                        fontSize: 13,
                        fontStyle: "normal",
                        fontWeight: 400,
                        lineHeight: 34,
                        letterSpacing: 0.13,
                        paddingLeft: 10,
                    }}
                >
                    {new Date(data.dateTime).toLocaleDateString()}
                </Text>
            </View>

            <Svg
                width={19}
                height={19}
                viewBox="0 0 19 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginTop: "2%", marginLeft: "-78.5%" }}
            >
                <Path
                    d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
                    fill="#000"
                />
            </Svg>

            <Text
                style={{
                    color: "#263238",
                    fontFamily: "Poppins",
                    fontSize: 13,
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: 34,
                    letterSpacing: 0.13,
                    marginLeft: "-47%",
                    marginTop: "-7.75%",
                }}
            >
                {new Date(data.dateTime).toLocaleTimeString()}
            </Text>

            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    alignSelf: "flex-start",
                    marginLeft: "8%",
                }}
            >
                <Svg
                    width={19}
                    height={19}
                    viewBox="0 0 19 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <Path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                        fill="#000"
                    />
                </Svg>

                <Text
                    style={{
                        color: "#263238",
                        fontFamily: "Poppins",
                        fontSize: 13,
                        fontStyle: "normal",
                        fontWeight: 400,
                        lineHeight: 34,
                        letterSpacing: 0.13,
                        paddingLeft: "2%",
                    }}
                >
                    {data.address}
                </Text>
            </View>

            <View
                style={{
                    width: "100%",
                    paddingVertical: 10,
                    borderRadius: (0, 0, 10, 10),
                    backgroundColor: "rgba(0,0,0,0.79)",
                    marginTop: "2%",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-evenly",
                }}
            >
                <Pressable
                    onPress={(e) => {
                        validateUserSetup(
                            chat(data._id, undefined, data.title),
                            navigation,
                            authData,
                            dispatch
                        );
                    }}
                >
                    <Svg
                        width={34}
                        height={34}
                        viewBox="0 0 34 34"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        // style={{position: "absolute"}}
                    >
                        <Circle
                            cx={17}
                            cy={17}
                            r={17}
                            fill="#fff"
                            fillOpacity={0.13}
                        />
                        <G
                            clipPath="url(#clip0_194_1040)"
                            fill="#fff"
                            translateX={4.4}
                            translateY={4.2}
                        >
                            <Path d="M 5.487 19.22 l 3.039 -1.014 l 0.532 0.266 c 1.222 0.61 2.58 0.934 4.005 0.934 c 4.758 0 8.624 -3.746 8.624 -7.906 s -3.866 -7.906 -8.625 -7.906 c -4.758 0 -8.624 3.746 -8.624 7.906 c 0 1.553 0.56 3.128 2.087 5.122 l -1.04 2.596 M 4.47 21.073 a 0.719 0.719 0 0 1 -0.896 -0.949 l 1.311 -3.277 C 3.69 15.28 3 13.405 3 11.5 c 0 -4.764 4.313 -9.344 10.063 -9.344 c 5.75 0 10.062 4.58 10.062 9.344 c 0 4.764 -4.313 9.344 -10.063 9.344 a 10.356 10.356 0 0 1 -4.647 -1.087 l -3.944 1.315" />
                            <Path d="M12.463 12.65a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm4.312 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm-8.625 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3z" />
                        </G>
                    </Svg>
                </Pressable>

                <View style={styles.bottom_item_group}>
                    <Svg
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <Path
                            d="M3 20V4l14.3 6H17c-.583 0-1.133.067-1.65.2a8.093 8.093 0 00-1.5.55L5 7v3.5l6 1.5-6 1.5V17l5.4-2.3a7.42 7.42 0 00-.3 1.137c-.067.375-.1.762-.1 1.163v.05L3 20zm14 2c-1.383 0-2.563-.488-3.538-1.463-.975-.975-1.463-2.154-1.462-3.537 0-1.383.488-2.563 1.463-3.538.975-.975 2.154-1.463 3.537-1.462 1.383 0 2.563.488 3.538 1.463.975.975 1.463 2.154 1.462 3.537 0 1.383-.488 2.563-1.463 3.538-.975.975-2.154 1.463-3.537 1.462zm1.65-2.65l.7-.7-1.85-1.85V14h-1v3.2l2.15 2.15zM5 14.7V7v10-2.3z"
                            fill="#fff"
                        />
                    </Svg>

                    <Text
                        style={{
                            color: "#FFF",
                            fontFamily: "Poppins",
                            fontSize: 16,
                            fontStyle: "normal",
                            fontWeight: 400,
                            lineHeight: 34,
                            letterSpacing: 0.15,
                            paddingLeft: "2%",
                        }}
                    >
                        Rescheduled
                    </Text>
                </View>

                <Pressable
                    style={styles.bottom_item_group}
                    onPress={() => {
                        navigation.navigate("Cancel");
                    }}
                >
                    <Svg
                        width={20}
                        height={20}
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <G clipPath="url(#clip0_87_627)">
                            <Path
                                d="M10 0a10 10 0 100 20 10 10 0 000-20zM2 10a8 8 0 011.69-4.9L14.9 16.31A8 8 0 012 10zm14.31 4.9L5.1 3.69A8 8 0 0116.31 14.9z"
                                fill="#fff"
                            />
                        </G>
                        <Defs>
                            <ClipPath id="clip0_87_627">
                                <Path fill="#fff" d="M0 0H20V20H0z" />
                            </ClipPath>
                        </Defs>
                    </Svg>

                    <Text
                        style={{
                            color: "#FFF",
                            fontFamily: "Poppins",
                            fontSize: 15,
                            fontStyle: "normal",
                            fontWeight: 400,
                            lineHeight: 34,
                            letterSpacing: 0.15,
                            paddingLeft: "2%",
                        }}
                    >
                        Cancel
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}

async function createChatThread(data, user_id_info, navigation) {
    const baseChatId = `${data.client._id}_${user_id_info.tokenData._id}`;

    const dataNode = {
        gigId: data._id,
        lastMessage: "",
        userId: user_id_info.tokenData._id,
        client_id: data.client._id,
        des: data.description,
        title: data.title,
        name: data.client.firstName + " " + data.client.lastName,
        [user_id_info.tokenData._id]: {
            profilePicture:
                user_id_info.profileInfo.profilePicture || constants.defaultProfilePic,
            name: user_id_info.profileInfo.firstName,
        },
        [data.client._id]: {
            profilePicture: data.client.profilePicture,
            name: data.client.firstName + " " + data.client.lastName,
        },
        theadId: baseChatId,
    };

    try {
        const chatSessionDocRef = await firestore().doc(
            `chatSession/${baseChatId}`
        );

        console.log(JSON.stringify(dataNode));

        await chatSessionDocRef.set(dataNode);
    } catch (error) {
        console.error("Firestore Error:", error);
    }
    navigation.navigate("Inbox Stack", {
        screen: "Chat",
        params: {
            gigId: data._id,
            gigTitle: data.title,
            cleint_id: data.client._id,
            userId: user_id_info,
            profilePicture: data.client.profilePicture,
            name: data.client.firstName + " " + data.client.lastName,
            des: data.description,
            title: data.title,
            theadID: baseChatId,
        },
        initial: false,
    });
}
function GigsApplied({ data, navigation }) {
    const user_id_info = useSelector((state) => state.auth);
    console.log(JSON.stringify(data));
    return (
        <View style={styles.container}>
            <View
                style={{
                    flexDirection: "row",
                    width: "90%",
                    borderRadius: 1,
                    marginTop: "3%",
                    marginLeft: "10%",
                    justifyContent: "space-between",
                    alignSelf: "flex-start",
                }}
            >
                <View style={{ width: "70%" }}>
                    <Pressable
                        onPress={(e) => {
                            navigation.navigate("ViewJob");
                        }}
                    >
                        <Text
                            numberOfLines={2}
                            style={{
                                color: "rgba(0,0,0,0.81)",
                                fontFamily: "Poppins",
                                fontSize: 15,
                                fontStyle: "normal",
                                fontWeight: 700,
                                lineHeight: 24,
                                letterSpacing: -0.09,
                            }}
                        >
                            {data.description}
                        </Text>
                    </Pressable>

                    <View
                        style={{ flexDirection: "row", alignItems: "center" }}
                    >
                        <Svg
                            width={17}
                            height={17}
                            viewBox="0 0 17 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <Path
                                d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                                fill="#000"
                            />
                        </Svg>
                        {/* <Text
                            style={{
                                color: "#263238",
                                fontFamily: "Poppins",
                                fontSize: 13,
                                fontStyle: "normal",
                                fontWeight: 400,
                                lineHeight: 34,
                                letterSpacing: 0.13,
                                paddingLeft: 3,
                            }}
                        >
                         {data.date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} 
                        </Text> */}
                    </View>
                </View>
                <Pressable
                    style={{
                        marginTop: "3%",
                        width: "30%",
                        alignItems: "center",
                    }}
                    onPress={() => navigation.navigate("Profile Screen")}
                >
                    <Image
                        source={data.client.profilePicture}
                        style={{ width: 58, height: 58, borderRadius: 58 }}
                    />

                    <Text
                        style={{
                            color: "#000",
                            fontFamily: "Poppins",
                            fontSize: 13,
                            fontStyle: "normal",
                            fontWeight: 700,
                            lineHeight: 24,
                            letterSpacing: -0.078,
                        }}
                    >
                        {data.name}
                    </Text>
                </Pressable>
            </View>

            <View style={styles.middle_item_group}>
                <Svg
                    width={19}
                    height={19}
                    viewBox="0 0 19 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <Path
                        d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
                        fill="#000"
                    />
                </Svg>

                {/* <Text
                    style={{
                        color: "#263238",
                        fontFamily: "Poppins",
                        fontSize: 13,
                        fontStyle: "normal",
                        fontWeight: 400,
                        lineHeight: 34,
                        letterSpacing: 0.13,
                        paddingLeft: 10
                    }}
                >{data.dateTime.toLocaleTimeString()}</Text> */}
            </View>

            <View style={styles.middle_item_group}>
                <Svg
                    width={19}
                    height={19}
                    viewBox="0 0 19 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <Path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                        fill="#000"
                    />
                </Svg>

                <Text
                    style={{
                        color: "#263238",
                        fontFamily: "Poppins",
                        fontSize: 13,
                        fontStyle: "normal",
                        fontWeight: 400,
                        lineHeight: 34,
                        letterSpacing: 0.13,
                        paddingLeft: 10,
                        width: "80%",
                    }}
                >
                    {data.address}
                </Text>
            </View>

            <Pressable
                style={{
                    width: "100%",
                    paddingBottom: 10,
                    borderRadius: (0, 0, 10, 10),
                    backgroundColor: "rgba(0,0,0,0.79)",
                    marginTop: "3%",
                }}
                onPress={() => createChatThread(data, user_id_info, navigation)}
            >
                <View>
                    <Svg
                        width={34}
                        height={34}
                        viewBox="0 0 34 34"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ paddingLeft: "85%", marginTop: "2%" }}
                    >
                        <Circle
                            cx={17}
                            cy={17}
                            r={17}
                            fill="#fff"
                            fillOpacity={0.13}
                        />
                    </Svg>
                    <Svg
                        width={23}
                        height={23}
                        viewBox="0 0 23 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ marginTop: "-8.5%", marginLeft: "39%" }}
                    >
                        <G clipPath="url(#clip0_194_1040)" fill="#fff">
                            <Path d="M5.487 19.22l3.039-1.014.532.266c1.222.61 2.58.934 4.005.934 4.758 0 8.624-3.746 8.624-7.906s-3.866-7.906-8.625-7.906c-4.758 0-8.624 3.746-8.624 7.906 0 1.553.56 3.128 1.59 4.475l.497.647-1.04 2.596.002.001zM4.47 21.073a.719.719 0 01-.896-.949l1.311-3.277C3.69 15.28 3 13.405 3 11.5c0-4.764 4.313-9.344 10.063-9.344 5.75 0 10.062 4.58 10.062 9.344 0 4.764-4.313 9.344-10.063 9.344a10.356 10.356 0 01-4.647-1.087l-3.944 1.315v.002z" />
                            <Path d="M12.463 12.65a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm4.312 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm-8.625 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3z" />
                        </G>
                        <Defs>
                            <ClipPath id="clip0_194_1040">
                                <Path fill="#fff" d="M0 0H23V23H0z" />
                            </ClipPath>
                        </Defs>
                    </Svg>
                </View>

                <Text
                    style={{
                        color: "#FFF",
                        fontFamily: "Poppins",
                        fontSize: 15,
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: 34,
                        letterSpacing: 0.15,
                        marginTop: "-8.5%",
                        paddingLeft: "50%",
                    }}
                >
                    Chat
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    activefilterText: {
        color: "#FFF",
        fontWeight: 700,
    },
    inactiveFilterText: {
        color: "#263238",
        fontWeight: 400,
    },
    baseFilterText: {
        lineHeight: 34,
        letterSpacing: 0.13,
        alignSelf: "center",
        fontStyle: "normal",
        // width: "33%",
        fontFamily: "Poppins",
        fontSize: 13,
    },
    activeFilterView: {
        borderRadius: 11,
        backgroundColor: "rgba(237.5, 64.5, 49, 1)",
    },
    inactiveFilterView: {},
    baseFilterView: {
        padding: 5,
        flexGrow: 1,
        paddingVertical: 10,
    },
    container: {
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
        width: "80%",
        borderRadius: 10,
        backgroundColor: "#FFF",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        marginTop: "5%",
    },
    bottom_item_group: {
        flexDirection: "row",
        // alignContent: 'center',
        alignItems: "center",
        justifyContent: "space-between",
    },
    middle_item_group: {
        flexDirection: "row",
        alignSelf: "flex-start",
        alignItems: "center",
        paddingLeft: "8%",
        justifyContent: "space-between",
    },
});
