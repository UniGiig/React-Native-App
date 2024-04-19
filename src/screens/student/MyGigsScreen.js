// /@ts-check
import {
    Text,
    View,
    StyleSheet,
    Pressable,
    Image,
    FlatList,
} from "react-native";
import React, { useEffect, useMemo, useState } from "react";
import Svg, { Path, G, Defs, ClipPath } from "react-native-svg";
import { useDispatch, useSelector } from "react-redux";
import {
    capitalizeFirstLetter,
    chat,
    createChatThreadIfNessacaryThunk,
    validateUserSetup,
} from "../../utils/handleSetup";
import constants from "../../constants/constants";
import firestore from "@react-native-firebase/firestore";
import {
    updateGigsIfNecessary,
    updatePastGigs,
    updatePastGigsIfNecessary,
    updatePendingGigs,
    updatePendingGigsIfNecessary,
    updateScheduledGigs,
    updateScheduledGigsIfNecessary,
} from "../../redux/reducers/studentDataReducer";
import { subtractDateAndFormat } from "../../utils/date";
import { fontSize } from "../../constants/responsive";
import useGlobalState from "../../../StateContext";
import { Entypo } from "@expo/vector-icons";
export default function MyGigs({ navigation }) {
    const [selectedFilter, setSelectedFilter] = useState("Scheduled");
    const scheduledGigs = useSelector(state => state.studentData.scheduledGigs);
    const pendingGigs = useSelector(state => state.studentData.pendingGigs);
    const pastGigs = useSelector(state => state.studentData.pastGigs);

    const [refreshing, setRefreshing] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        onSchedulePress();
        dispatch(updateGigsIfNecessary);
    }, []);

    const data = useMemo(() => {
        if (selectedFilter === "Scheduled") {
            return scheduledGigs;
        } else if (selectedFilter === "Pending") {
            return pendingGigs;
        } else {
            return pastGigs;
        }
    }, [selectedFilter, scheduledGigs, pendingGigs, pastGigs]);

    const onSchedulePress = () => {
        setSelectedFilter("Scheduled");
        dispatch(updateScheduledGigsIfNecessary);
    };

    const onPendingPress = () => {
        setSelectedFilter("Pending");
        dispatch(updatePendingGigsIfNecessary);
    };

    const onPastPress = () => {
        setSelectedFilter("Past");
        dispatch(updatePastGigsIfNecessary);
    };

    const onRefresh = () => {
        if (selectedFilter === "Scheduled") {
            dispatch(updateScheduledGigs);
        } else if (selectedFilter === "Pending") {
            dispatch(updatePendingGigs);
        } else {
            dispatch(updatePastGigs);
        }
    };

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
                    borderRadius: 11,
                    backgroundColor: "#FFF",
                    alignSelf: "center",
                    marginTop: "5%",
                }}
            >
                <View
                    style={{
                        flexDirection: "row",
                        width: "100%",
                        alignSelf: "center",
                        justifyContent: "center",
                    }}
                >
                    <Pressable
                        onPress={onSchedulePress}
                        style={[
                            styles.baseFilterView,
                            selectedFilter === "Scheduled"
                                ? {
                                      ...styles.activeFilterView,
                                      borderTopRightRadius: 0,
                                      borderBottomRightRadius: 0,
                                  }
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
                        onPress={onPendingPress}
                        style={[
                            styles.baseFilterView,
                            selectedFilter === "Pending"
                                ? {
                                      ...styles.activeFilterView,
                                      borderRadius: 0,
                                  }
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
                        onPress={onPastPress}
                        style={[
                            styles.baseFilterView,
                            selectedFilter === "Past"
                                ? {
                                      ...styles.activeFilterView,
                                      borderTopLeftRadius: 0,
                                      borderBottomLeftRadius: 0,
                                  }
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
                    fontWeight: "700",
                    lineHeight: 24,
                    letterSpacing: -0.09,
                    textDecorationLine: "underline",
                    alignSelf: "center",
                    marginTop: "4%",
                }}
            >
                Total Gigs ({data.length})
            </Text>

            <FlatList
                data={data}
                renderItem={({ item }) => (
                    <GigsContainer
                        data={item}
                        navigation={navigation}
                        isScheduled={selectedFilter === "Scheduled"}
                    />
                )}
                extraData={selectedFilter}
                refreshing={refreshing}
                onRefresh={() => {
                    setRefreshing(true);
                    onRefresh();
                    setRefreshing(false);
                }}
            />
        </>
    );
}

async function createChatThread(data, user_id_info, navigation) {
    const baseChatId = `${data.client._id}_${data._id}_${user_id_info.tokenData._id}`;

    const dataNode = {
        gigId: data._id,
        lastMessage: "",
        userId: user_id_info.tokenData._id,
        client_id: data.client._id,
        title: data.title,
        [user_id_info.tokenData._id]: {
            profilePicture:
                user_id_info.profileInfo.profilePicture ||
                constants.defaultProfilePic,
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

        await chatSessionDocRef.set(dataNode);
    } catch (error) {
        console.error("Firestore Error:", error);
    }
    navigation.navigate("Chat", {
        gigId: data._id,
        gigTitle: data.title,
        cleint_id: data.client._id,
        userId: user_id_info,
        profilePicture: data.client.profilePicture,
        name: data.client.firstName + " " + data.client.lastName,
        des: data.description,
        title: data.title,
        isInBox: false,
        theadID: baseChatId,
    });
}

function GigsScheduledBottomBar({ data, navigation }) {
    const dispatch = useDispatch();
    const authData = useSelector(state => state.auth);
    const [_, setChatFunction] = useGlobalState();

    return (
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
                onPress={e => {
                    const chatFinish = () =>
                        dispatch(
                            createChatThreadIfNessacaryThunk(
                                data._id,
                                data,
                                data.title,
                                data.client._id,
                                {
                                    name:
                                        data.client.firstName +
                                        " " +
                                        data.client.lastName,
                                    profilePicture: data.client.profilePicture,
                                    pushNotificationKey:
                                        data?.client?.pushNotificationKey,
                                }
                            )
                        );
                    validateUserSetup(
                        chat(
                            data._id,
                            data,
                            data.client?._id,
                            data.title,
                            data.client?.firstName,
                            false,
                            data?.client?.pushNotificationKey
                        ),
                        navigation,
                        authData,
                        dispatch,
                        chatFinish
                    );
                    setChatFunction(chatFinish);
                }}
            >
                <Svg width={34} height={34} viewBox="0 0 34 34" fill="none">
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
                <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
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
                        fontWeight: "400",
                        lineHeight: 34,
                        letterSpacing: 0.15,
                        paddingLeft: "2%",
                    }}
                >
                    Reschedule
                </Text>
            </View>

            <Pressable
                style={styles.bottom_item_group}
                onPress={() => {
                    navigation.navigate("Cancel", { _id: data._id });
                }}
            >
                <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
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
                        fontWeight: "400",
                        lineHeight: 34,
                        letterSpacing: 0.15,
                        paddingLeft: "2%",
                    }}
                >
                    Cancel
                </Text>
            </Pressable>
        </View>
    );
}

function GigsAppliedBottomBar({ data, navigation }) {
    const user_id_info = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const [, setChatFunction] = useGlobalState();

    return (
        <Pressable
            style={{
                width: "100%",
                borderRadius: (0, 0, 10, 10),
                backgroundColor: "rgba(0,0,0,0.79)",
                marginTop: "3%",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                alignContent: "center",
                paddingVertical: "2%",
            }}
            onPress={() => {
                const chatFinish = () =>
                    dispatch(
                        createChatThreadIfNessacaryThunk(
                            data._id,
                            data,
                            data.title,
                            data.client._id,
                            {
                                name:
                                    data.client.firstName +
                                    " " +
                                    data.client.lastName,
                                profilePicture: data.client.profilePicture,
                            }
                        )
                    );
                validateUserSetup(
                    chat(
                        data._id,
                        data,
                        data.client._id,
                        data.title,
                        data.client.firstName + " " + data.client.lastName,
                        false,
                        data?.client?.pushNotificationKey
                    ),
                    navigation,
                    user_id_info,
                    dispatch,
                    chatFinish
                );
                setChatFunction(chatFinish);
            }}
        >
            <Svg width={23} height={23} viewBox="0 0 23 23" fill="none">
                <G fill="#fff">
                    <Path d="M5.487 19.22l3.039-1.014.532.266c1.222.61 2.58.934 4.005.934 4.758 0 8.624-3.746 8.624-7.906s-3.866-7.906-8.625-7.906c-4.758 0-8.624 3.746-8.624 7.906 0 1.553.56 3.128 1.59 4.475l.497.647-1.04 2.596.002.001zM4.47 21.073a.719.719 0 01-.896-.949l1.311-3.277C3.69 15.28 3 13.405 3 11.5c0-4.764 4.313-9.344 10.063-9.344 5.75 0 10.062 4.58 10.062 9.344 0 4.764-4.313 9.344-10.063 9.344a10.356 10.356 0 01-4.647-1.087l-3.944 1.315v.002z" />
                    <Path d="M12.463 12.65a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm4.312 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm-8.625 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3z" />
                </G>
            </Svg>

            <Text
                style={{
                    color: "#FFF",
                    fontFamily: "Poppins",
                    fontSize: 15,
                    fontStyle: "normal",
                    fontWeight: "400",
                    lineHeight: 34,
                    letterSpacing: 0.15,
                    paddingLeft: "2%",
                }}
            >
                Chat
            </Text>
        </Pressable>
    );
}

function GigsContainer({ data, navigation, isScheduled }) {
    const showAddress = data?.isShowLocation && data?.address?.length > 0;
    const showDate = !data?.isDateTimeFlexible;
    const AddressView = () => {
        return (
            <View
                style={[
                    styles.middle_item_group,
                    {
                        alignItems: "flex-start",
                    },
                ]}
            >
                <Svg
                    width={19}
                    height={19}
                    viewBox="0 0 19 19"
                    fill="none"
                    style={{ marginTop: "1%" }}
                >
                    <Path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                        fill="#000"
                    />
                </Svg>

                <Text
                    style={[
                        styles.middle_item_text,
                        {
                            paddingLeft: "2%",
                        },
                    ]}
                >
                    {data.address}
                </Text>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View
                style={{
                    width: "100%",
                    paddingHorizontal: 15,
                    paddingTop: 15,
                }}
            >
                <View style={styles.headerContainer}>
                    <View
                        style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignSelf: "flex-start",
                        }}
                    >
                        <View>
                            <Pressable
                                onPress={e => {
                                    navigation.navigate(
                                        "View Gig",
                                        JSON.stringify(data)
                                    );
                                }}
                            >
                                <Text
                                    style={{
                                        color: "rgba(0,0,0,0.81)",
                                        fontFamily: "Poppins",
                                        fontSize: 15,
                                        fontStyle: "normal",
                                        fontWeight: "700",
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
                                        fontSize: fontSize(12),
                                        fontStyle: "normal",
                                        fontWeight: "700",
                                        lineHeight: 28,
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
                                        fontSize: fontSize(12),
                                        fontStyle: "normal",
                                        fontWeight: "400",
                                        lineHeight: 28,
                                        letterSpacing: 0.15,
                                        paddingLeft: "2%",
                                    }}
                                >
                                    {"  "}|{" "}
                                    {subtractDateAndFormat(
                                        new Date(data.endDateTime),
                                        new Date(data.dateTime)
                                    )}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <Pressable>
                        <Image
                            source={
                                data.client?.profilePicture
                                    ? { uri: data.client.profilePicture }
                                    : constants.defaultProfilePic
                            }
                            style={{
                                width: 50,
                                height: 50,
                                borderRadius: 25,
                                alignSelf: "center",
                                marginTop: "5%",
                            }}
                        />
                        <View style="flex: 1;">
                            <Text
                                style={{
                                    color: "#000",
                                    fontFamily: "Poppins",
                                    fontSize: 13,
                                    fontStyle: "normal",
                                    fontWeight: "700",
                                    alignSelf: "center",
                                }}
                            >
                                {data.client.firstName}
                            </Text>
                            <Text
                                style={{
                                    color: "#000",
                                    fontFamily: "Poppins",
                                    fontSize: 13,
                                    fontStyle: "normal",
                                    fontWeight: "700",
                                    alignSelf: "center",
                                }}
                            >
                                {data.client.lastName}
                            </Text>
                        </View>
                    </Pressable>
                </View>

                {data?.recurringType ? (
                    <View style={styles.middle_item_group}>
                        <Entypo name="cycle" size={20} color="black" />

                        <Text style={styles.middle_item_text}>
                            {capitalizeFirstLetter(data.recurringType)}
                        </Text>
                    </View>
                ) : undefined}

                {showDate ? (
                    <>
                        <View style={styles.middle_item_group}>
                            <Svg
                                width={17}
                                height={17}
                                viewBox="0 0 17 17"
                                fill="none"
                            >
                                <Path
                                    d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                                    fill="#000"
                                />
                            </Svg>

                            <Text style={styles.middle_item_text}>
                                {new Date(data.dateTime).toLocaleDateString()}
                            </Text>
                        </View>
                        <View style={styles.middle_item_group}>
                            <Svg
                                width={19}
                                height={19}
                                viewBox="0 0 19 19"
                                fill="none"
                            >
                                <Path
                                    d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
                                    fill="#000"
                                />
                            </Svg>

                            <Text style={styles.middle_item_text}>
                                {new Date(data.dateTime).toLocaleTimeString(
                                    undefined,
                                    {
                                        hour: "numeric",
                                        minute: "numeric",
                                        dayPeriod: "short",
                                    }
                                )}
                            </Text>
                        </View>
                    </>
                ) : null}

                {showAddress ? <AddressView /> : null}
            </View>

            {isScheduled ? (
                <GigsScheduledBottomBar data={data} navigation={navigation} />
            ) : (
                <GigsAppliedBottomBar data={data} navigation={navigation} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    activefilterText: {
        color: "#FFF",
        fontWeight: "700",
    },
    inactiveFilterText: {
        color: "#263238",
        fontWeight: "400",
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
    inactiveFilterView: {
        borderRadius: 11,
        backgroundColor: "#FFF",
    },
    baseFilterView: {
        padding: 5,
        flexGrow: 1,
        paddingVertical: 10,
        width: "35%",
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
    headerContainer: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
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
        justifyContent: "flex-start",
        marginBottom: "5%",
        width: "100%",
    },
    middle_item_text: {
        color: "#263238",
        fontFamily: "Poppins",
        fontSize: fontSize(14),
        fontStyle: "normal",
        fontWeight: "400",
        letterSpacing: 0.13,
        width: "85%",
        marginLeft: 15,
    },
});
