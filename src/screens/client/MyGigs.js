import {
    Text,
    View,
    StyleSheet,
    Pressable,
    Image,
    FlatList,
    Alert,
} from "react-native";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import Svg, { Path, G, Circle, Defs, ClipPath } from "react-native-svg";
import { useDispatch, useSelector } from "react-redux";
import {
    subtractDateAndFormat,
    subtractDateAndFormatNoNegative,
} from "../../utils/date";
import { chat } from "../../utils/handleSetup";
import constants from "../../constants/constants";
import {
    getPastData,
    getRequestData,
    getScheduleData,
    updateApplicants,
    updateApplicantsIfNecessary,
    updateGigs,
    updateGigsIfNecessary,
} from "../../redux/reducers/clientDataReducer";
import moment from "moment";
import Loader from "../../components/loader";
import { moderateScale } from "../../constants/responsive";

export default function MyGigs({ navigation, route }) {
    const [selectedFilter, setSelectedFilter] = useState("Scheduled");
    // const token = useSelector(state => state.auth.token)
    const [refreshing, setRefreshing] = useState(false);
    const list = useSelector(state => state.clientData.items);
    const applicants = useSelector(state => state.clientData.applicants);
    const dispatch = useDispatch();

    const tmpData = Object.values(list).map(item => ({
        ...item,
        userId: applicants?.[item._id]?.[0],
        date: new Date(item.dateTime),
        endDateTime: new Date(item.endDateTime),
        description: item.title,
        posted: new Date(item.createdAt),
        expiry: new Date(
            new Date(item.createdAt).getTime() + 1000 * 60 * 60 * 24 * 15
        ),
        profilePic: applicants?.[item?._id]?.[0]?.profilePicture
            ? { uri: applicants[item._id][0]?.profilePicture }
            : constants.defaultProfilePic,
        duration: subtractDateAndFormat(
            new Date(item.endDateTime),
            new Date(item.dateTime)
        ),
        name:
            applicants?.[item._id]?.[0]?.firstName +
            " " +
            applicants?.[item._id]?.[0]?.lastName,
    }));

    const currentDate = new Date();
    const scheduleData = tmpData.filter(
        item =>
            item.endDateTime - currentDate > 0 && item.status === "scheduled"
    );
    const pastFilter = tmpData.filter(
        item =>
            item.endDateTime - currentDate < 0 && item.status === "scheduled"
    );
    const pendingData = tmpData.filter(item => item.status == "pending");
    console.log(JSON.stringify(scheduleData));

    const callApi = cb => {
        const finish = cb || (() => {});
        dispatch(updateGigsIfNecessary);
        dispatch(updateApplicantsIfNecessary);
        finish();
    };

    useEffect(() => {
        //callApi()
        onSchedulePress();
    }, []);

    const contents = [
        {
            name: "Miekie K.",
            profilePic: require("../../../assets/Ellipse11126.png"),
            description: "Help me to do some presentations ready.",
            price: 45,
            duration: "03 Hours",
            date: new Date(),
            posted: new Date(),
            expiry: new Date(new Date().getTime() + 1000 * 60 * 60 * 24 * 15),
            time: "09:00 AM PDT",
            appliedUsers: 2,
            address: "45 street XYZ, London",
        },
        {
            name: "William H.",
            profilePic: 30,
            description: "Need a yoga expert for me to do yoga.",
            price: 37,
            duration: "04 Hours",
            date: new Date(),
            posted: new Date(),
            expiry: new Date(new Date().getTime() + 1000 * 60 * 60 * 24 * 15),
            time: "08:30 AM PDT",
            appliedUsers: 3,
            address: "45 street XYZ, London",
        },
    ];

    const renderCount = useMemo(() => {
        if (selectedFilter === "Scheduled") {
            return scheduleData.length;
        } else if (selectedFilter === "Pending") {
            return pendingData.length;
        } else {
            return pastFilter.length;
        }
    }, [scheduleData, pendingData, pastFilter]);

    const retunList = useMemo(() => {
        if (selectedFilter === "Scheduled") {
            return scheduleData;
        } else if (selectedFilter === "Pending") {
            return pendingData;
        } else {
            return pastFilter;
        }
    }, [scheduleData, pendingData, pastFilter]);

    const renderList = useCallback(
        ({ item, index }) => {
            if (selectedFilter === "Scheduled") {
                return (
                    <GigsScheduled
                        gigStatus={selectedFilter}
                        data={item}
                        navigation={navigation}
                    />
                );
            } else if (selectedFilter === "Pending") {
                return (
                    <GigsRequest
                        gigStatus={selectedFilter}
                        data={item}
                        navigation={navigation}
                    />
                );
            } else {
                return (
                    <GigsPast
                        gigStatus={selectedFilter}
                        data={item}
                        navigation={navigation}
                    />
                );
            }
        },
        [selectedFilter, scheduleData, pastFilter]
    );

    function onSchedulePress() {
        setSelectedFilter("Scheduled");

        dispatch(getScheduleData(true, true));
    }

    function onPenddingPress() {
        setSelectedFilter("Pending");

        dispatch(getRequestData(true, true));
    }
    //getPastData
    function onPastPress() {
        setSelectedFilter("Past");

        dispatch(getPastData(true, true));
    }
    function onRefresh() {
        setRefreshing(true);
        if (selectedFilter === "Scheduled") {
            dispatch(getScheduleData(false, false));
        } else if (selectedFilter === "Pending") {
            dispatch(getRequestData(false, false));
        } else {
            dispatch(getPastData(false, false));
        }
        setRefreshing(false);
    }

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
                        onPress={onSchedulePress}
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
                        onPress={onPenddingPress}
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
                            Requests
                        </Text>
                    </Pressable>

                    <Pressable
                        onPress={onPastPress}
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
                {"Total Gigs "}
                {renderCount}
            </Text>

            <FlatList
                data={retunList}
                renderItem={renderList}
                refreshing={refreshing}
                onRefresh={() => {
                    setRefreshing(true);
                    dispatch(updateGigs);
                    dispatch(updateApplicants);
                    setRefreshing(false);
                }}
            />
            <Loader />
        </>
    );
}

function GigsScheduled({ data: contents, navigation }) {
    console.log("scheduled");

    console.log(contents.userId);

    return (
        <View style={styles.container}>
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
                        onPress={e => {
                            navigation.navigate("ViewGigClient", {
                                gigId: contents._id,
                            });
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
                            {contents.description}
                        </Text>
                    </Pressable>

                    <View style={{ flexDirection: "row" }}>
                        <Text
                            style={{
                                fontFamily: "Poppins",
                                fontSize: 15,
                                fontStyle: "normal",
                                fontWeight: 700,
                                lineHeight: 34,
                                letterSpacing: 0.16,
                                color: "rgba(238, 65, 49, 1)",
                            }}
                        >
                            ${contents.price}/hr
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
                            {"  "}| {contents.duration}
                        </Text>
                    </View>
                </View>
                <Pressable
                    style={{
                        marginTop: "3%",
                        width: "30%",
                        alignItems: "center",
                    }}
                    onPress={e => {
                        navigation.navigate("Profile Screen", {
                            userId: contents.userId._id,
                        });
                    }}
                >
                    <Image
                        source={contents.profilePic}
                        style={{ width: 58, height: 58, borderRadius: 58 }}
                    />
                    <Text
                        style={{
                            color: "#000",
                            fontFamily: "Poppins",
                            fontSize: 13,
                            fontStyle: "normal",
                            fontWeight: 700,
                            lineHeight: 20,
                            letterSpacing: -0.078,
                            textAlign: "center",
                        }}
                    >
                        {contents.name}
                    </Text>
                </Pressable>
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
                    {moment(contents.endDateTime).format("L")}
                </Text>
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
                    {moment(contents.endDateTime).format("h:mm: a")}
                </Text>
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
                    width={19}
                    height={19}
                    viewBox="0 0 19 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        alignSelf: "flex-start",
                        paddingTop: 30,
                    }}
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
                        lineHeight: 27,
                        letterSpacing: 0.13,
                        paddingLeft: 10,
                        width: "93%",
                    }}
                >
                    {contents.address}
                </Text>
            </View>

            <Pressable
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
                    onPress={e =>
                        navigation.navigate(
                            "Inbox Stack",
                            chat(
                                contents._id,
                                contents.userId._id,
                                contents.title,
                                contents.userId.firstName
                            ).data
                        )
                    }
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
                        Reschedule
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
            </Pressable>
        </View>
    );
}

function GigsRequest({ data: item, navigation }) {
    console.log("request");
    return (
        <View
            style={{
                ...Platform.select({
                    ios: {
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: 0.14,
                        shadowRadius: 5,
                    },
                    android: { elevation: 5 },
                }),
                width: "80%",
                borderRadius: 10,
                backgroundColor: "#FFF",
                justifyContent: "center",
                alignItems: "center",
                alignSelf: "center",
                marginTop: "5%",
            }}
        >
            <Text
                numberOfLines={2}
                style={{
                    color: "#000",
                    fontFamily: "Poppins",
                    fontSize: 15,
                    fontStyle: "normal",
                    fontWeight: 700,
                    lineHeight: 24,
                    letterSpacing: -0.09,
                    marginTop: "4.5%",
                    alignSelf: "flex-start",
                    paddingLeft: "5.5%",
                }}
            >
                {item.description}
            </Text>
            {/* <View>
                <Svg
                    width={60}
                    height={60}
                    viewBox="0 0 60 60"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft: "78%", marginTop: "-10%" }}
                >
                    <G filter="url(#filter0_d_379_1682)">
                        <Circle cx={28} cy={28} r={16} fill="#fff" />
                        <Circle cx={28} cy={28} r={15.5} stroke="#000" strokeOpacity={0.26} />
                    </G>
                </Svg>
                <Svg
                    width={16}
                    height={17}
                    viewBox="0 0 16 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft: "84%", marginTop: "-12%" }}
                >
                    <G
                        stroke="#000"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <Path d="M8 3.453c.414 0 .75-.357.75-.797 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797zM8 9.297c.414 0 .75-.357.75-.797 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797zM8 15.14c.414 0 .75-.356.75-.796 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797z" />
                    </G>
                </Svg>
            </View> */}
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    alignSelf: "center",
                    marginTop: "5%",
                    marginLeft: "4%",
                }}
            >
                <Svg
                    width={19}
                    height={19}
                    viewBox="0 0 19 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        alignSelf: "flex-start",
                        paddingTop: "10%",
                    }}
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
                        lineHeight: 24,
                        letterSpacing: 0.13,
                        paddingLeft: "5%",
                        width: "92%",
                    }}
                >
                    {item.address}
                </Text>
            </View>
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    alignSelf: "center",
                    marginLeft: "4%",
                }}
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
                <Text
                    style={{
                        color: "#263238",
                        fontFamily: "Poppins",
                        fontSize: 13,
                        fontStyle: "normal",
                        fontWeight: 400,
                        lineHeight: 34,
                        letterSpacing: 0.13,
                        width: "92%",
                        paddingLeft: "5%",
                    }}
                >
                    {/* {subtractDateAndFormatNoNegative(item.expiry, new Date()) ? "Expires in" + subtractDateAndFormatNoNegative(item.expiry, new Date()) : "Expired"}  */}
                    {moment(item.endDateTime).diff(moment(item.dateTime)) == 0
                        ? "Expired"
                        : "Expires in " +
                          moment(
                              moment(item.endDateTime).diff(
                                  moment(item.dateTime)
                              )
                          ).fromNow(true)}
                </Text>
            </View>
            <Text
                style={{
                    color: "#263238",
                    fontFamily: "Poppins",
                    fontSize: 11,
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: 34,
                    letterSpacing: 0.11,
                    marginBottom: "9.5%",
                }}
            >
                Posted {moment(item.posted).fromNow(true)} ago
            </Text>
            <View
                style={{
                    width: undefined,
                    alignSelf: "stretch",
                    margin: moderateScale(5),
                    height: 50,
                    borderRadius: (0, 0, 10, 10),
                    backgroundColor: "rgba(237.5,64.5,49,1)",
                    marginTop: "-8.5%",
                }}
            >
                <Svg
                    width={31}
                    height={31}
                    viewBox="0 0 31 31"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft: "25%", marginTop: "2.5%" }}
                >
                    <G clipPath="url(#clip0_390_1942)" fill="#fff">
                        <Path d="M10.333 13.898h-.749a7.467 7.467 0 00-5.537 2.17l-.206.241v7.13h3.513v-4.047l.474-.534.215-.25a9.471 9.471 0 014.056-2.462 5.674 5.674 0 01-1.766-2.248zM26.987 16.043a7.467 7.467 0 00-5.537-2.17c-.313 0-.627.018-.938.051a5.675 5.675 0 01-1.722 2.11 9.395 9.395 0 014.305 2.583l.215.241.465.534v4.056h3.393v-7.164l-.18-.241zM9.558 12.22h.267a5.554 5.554 0 012.678-5.417 3.522 3.522 0 10-2.945 5.45v-.034zM21.037 11.573c.01.198.01.397 0 .595.165.026.332.04.5.043h.163a3.521 3.521 0 10-3.212-5.322 5.623 5.623 0 012.549 4.684zM15.388 15.431a3.85 3.85 0 100-7.698 3.85 3.85 0 000 7.698z" />
                        <Path d="M15.595 17.48a8.345 8.345 0 00-6.123 2.325l-.215.242v5.45a1.352 1.352 0 001.378 1.327h9.894a1.353 1.353 0 001.378-1.327v-5.433l-.207-.259a8.249 8.249 0 00-6.105-2.325z" />
                    </G>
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
                        marginLeft: "36%",
                        marginTop: "-9.5%",
                    }}
                    onPress={() =>
                        navigation.navigate("Applicants", { gigId: item._id })
                    }
                >
                    View Applicants ({item.appliedUsers})
                </Text>
            </View>
        </View>
    );
}

function GigsPast({ data: contents, navigation }) {
    console.log("past");

    console.log(contents.userId);

    return (
        <View style={styles.container}>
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
                        onPress={e => {
                            navigation.navigate("ViewGigClient", {
                                gigId: contents._id,
                            });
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
                            {contents.description}
                        </Text>
                    </Pressable>

                    <View style={{ flexDirection: "row" }}>
                        <Text
                            style={{
                                fontFamily: "Poppins",
                                fontSize: 15,
                                fontStyle: "normal",
                                fontWeight: 700,
                                lineHeight: 34,
                                letterSpacing: 0.16,
                                color: "rgba(238, 65, 49, 1)",
                            }}
                        >
                            ${contents.price}/hr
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
                            {"  "}| {contents.duration}
                        </Text>
                    </View>
                </View>
                <Pressable
                    style={{
                        marginTop: "3%",
                        width: "30%",
                        alignItems: "center",
                    }}
                    onPress={e => {
                        navigation.navigate("Profile Screen", {
                            userId: contents.userId._id,
                        });
                    }}
                >
                    <Image
                        source={contents.profilePic}
                        style={{ width: 58, height: 58, borderRadius: 58 }}
                    />
                    <Text
                        style={{
                            color: "#000",
                            fontFamily: "Poppins",
                            fontSize: 13,
                            fontStyle: "normal",
                            fontWeight: 700,
                            lineHeight: 20,
                            letterSpacing: -0.078,
                            textAlign: "center",
                        }}
                    >
                        {contents.name}
                    </Text>
                </Pressable>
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
                    {moment(contents.endDateTime).format("L")}
                </Text>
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
                    {moment(contents.endDateTime).format("h:mm: a")}
                </Text>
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
                    width={19}
                    height={19}
                    viewBox="0 0 19 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        alignSelf: "flex-start",
                        paddingTop: 30,
                    }}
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
                        lineHeight: 27,
                        letterSpacing: 0.13,
                        paddingLeft: 10,
                        width: "93%",
                    }}
                >
                    {contents.address}
                </Text>
            </View>

            <Pressable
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
                    onPress={e =>
                        navigation.navigate(
                            "Inbox Stack",
                            chat(
                                contents._id,
                                contents.userId._id,
                                contents.title,
                                contents.userId.firstName
                            ).data
                        )
                    }
                >
                    <Svg
                        width={34}
                        height={34}
                        viewBox="0 0 34 34"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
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

                {/* <View style={styles.bottom_item_group}>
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
                        Reschedule
                    </Text>
                </View> */}
            </Pressable>
        </View>
    );
}

// function GigsPast({ data: contents, navigation }) {
//     console.log("past------");
//     console.log(contents);
//     return (
//         <View style={styles.container}>
//             <View
//                 style={{
//                     flexDirection: "row",
//                     width: "85%",
//                     borderRadius: 1,
//                     marginTop: "3%",
//                     justifyContent: "space-between",
//                     alignSelf: "flex-start",
//                 }}
//             >
//                 <View style={{ width: "70%" }}>
//                     <Pressable
//                         onPress={e => {
//                             navigation.navigate("ViewJob");
//                         }}
//                     >
//                         <Text
//                             numberOfLines={2}
//                             style={{
//                                 color: "rgba(0,0,0,0.81)",
//                                 fontFamily: "Poppins",
//                                 fontSize: 15,
//                                 fontStyle: "normal",
//                                 fontWeight: 700,
//                                 lineHeight: 24,
//                                 letterSpacing: -0.09,
//                             }}
//                         >
//                             {contents.description}
//                         </Text>
//                     </Pressable>

//                     <View
//                         style={{ flexDirection: "row", alignItems: "center" }}
//                     >
//                         <Svg
//                             width={17}
//                             height={17}
//                             viewBox="0 0 17 17"
//                             fill="none"
//                             xmlns="http://www.w3.org/2000/svg"
//                         >
//                             <Path
//                                 d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
//                                 fill="#000"
//                             />
//                         </Svg>
//                         <Text
//                             style={{
//                                 color: "#263238",
//                                 fontFamily: "Poppins",
//                                 fontSize: 13,
//                                 fontStyle: "normal",
//                                 fontWeight: 400,
//                                 lineHeight: 34,
//                                 letterSpacing: 0.13,
//                                 paddingLeft: 3,
//                             }}
//                         >
//                             {moment(contents.date).format("L")}
//                         </Text>
//                     </View>
//                 </View>
//                 <Pressable
//                     style={{ marginTop: "3%" }}
//                     onPress={() => navigation.navigate("Profile Screen")}
//                 >
//                     <Image
//                         source={contents.profilePic}
//                         style={{ width: 58, height: 58, borderRadius: 58 }}
//                     />

//                     <Text
//                         style={{
//                             color: "#000",
//                             fontFamily: "Poppins",
//                             fontSize: 13,
//                             fontStyle: "normal",
//                             fontWeight: 700,
//                             lineHeight: 24,
//                             letterSpacing: -0.078,
//                         }}
//                     >
//                         {contents.name}
//                     </Text>
//                 </Pressable>
//             </View>

//             <View style={styles.middle_item_group}>
//                 <Svg
//                     width={19}
//                     height={19}
//                     viewBox="0 0 19 19"
//                     fill="none"
//                     xmlns="http://www.w3.org/2000/svg"
//                 >
//                     <Path
//                         d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
//                         fill="#000"
//                     />
//                 </Svg>

//                 <Text
//                     style={{
//                         color: "#263238",
//                         fontFamily: "Poppins",
//                         fontSize: 13,
//                         fontStyle: "normal",
//                         fontWeight: 400,
//                         lineHeight: 34,
//                         letterSpacing: 0.13,
//                         paddingLeft: 10,
//                     }}
//                 >
//                     {moment(contents.date).format("h:mm: a")}
//                 </Text>
//             </View>

//             <Svg
//                 width={19}
//                 height={19}
//                 viewBox="0 0 19 19"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//                 style={{ marginLeft: "-78%", marginTop: "2%" }}
//             >
//                 <Path
//                     fillRule="evenodd"
//                     clipRule="evenodd"
//                     d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
//                     fill="#000"
//                 />
//             </Svg>

//             <Text
//                 style={{
//                     color: "#263238",
//                     fontFamily: "Poppins",
//                     fontSize: 13,
//                     fontStyle: "normal",
//                     fontWeight: 400,
//                     lineHeight: 34,
//                     letterSpacing: 0.13,
//                     marginLeft: "-25.5%",
//                     marginTop: "-7.75%",
//                 }}
//             >
//                 {contents.address}
//             </Text>

//             <Text
//                 style={{
//                     color: "#00B41D",
//                     fontFamily: "Poppins",
//                     fontSize: 13,
//                     fontStyle: "normal",
//                     fontWeight: 700,
//                     lineHeight: 34,
//                     letterSpacing: 0.13,
//                     marginTop: "-10%",
//                     marginLeft: "65%",
//                 }}
//             >
//                 Completed
//             </Text>

//             {/* <Pressable
//                 style={{ width: '100%', paddingBottom: 10, borderRadius: (0, 0, 10, 10), backgroundColor: "rgba(0,0,0,0.79)", marginTop: '3%' }}
//                 onPress={() => navigation.navigate("Inbox Stack", {
//                     screen: "Chat",
//                     params: {
//                         // clientId: contents._id,
//                         // gigId: contents._id,
//                         // userId: contents.id 

                        
//                     },
//                     initial: false,
//                 })}
//             >



//                 <View>
//                     <Svg
//                         width={34}
//                         height={34}
//                         viewBox="0 0 34 34"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{ paddingLeft: "85%", marginTop: "2%" }}
//                     >
//                         <Circle cx={17} cy={17} r={17} fill="#fff" fillOpacity={0.13} />
//                     </Svg>
//                     <Svg
//                         width={23}
//                         height={23}
//                         viewBox="0 0 23 23"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{ marginTop: "-8.5%", marginLeft: "39%" }}
//                     >
//                         <G clipPath="url(#clip0_194_1040)" fill="#fff">
//                             <Path d="M5.487 19.22l3.039-1.014.532.266c1.222.61 2.58.934 4.005.934 4.758 0 8.624-3.746 8.624-7.906s-3.866-7.906-8.625-7.906c-4.758 0-8.624 3.746-8.624 7.906 0 1.553.56 3.128 1.59 4.475l.497.647-1.04 2.596.002.001zM4.47 21.073a.719.719 0 01-.896-.949l1.311-3.277C3.69 15.28 3 13.405 3 11.5c0-4.764 4.313-9.344 10.063-9.344 5.75 0 10.062 4.58 10.062 9.344 0 4.764-4.313 9.344-10.063 9.344a10.356 10.356 0 01-4.647-1.087l-3.944 1.315v.002z" />
//                             <Path d="M12.463 12.65a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm4.312 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm-8.625 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3z" />
//                         </G>
//                         <Defs>
//                             <ClipPath id="clip0_194_1040">
//                                 <Path fill="#fff" d="M0 0H23V23H0z" />
//                             </ClipPath>
//                         </Defs>
//                     </Svg>
//                 </View>


//                 <Text style={{ color: "#FFF", fontFamily: "Poppins", fontSize: 15, fontStyle: "normal", fontWeight: '400', lineHeight: 34, letterSpacing: 0.15, marginTop: "-8.5%", paddingLeft: "50%" }}>Chat</Text>

//             </Pressable> */}
//         </View>
//     );
// }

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
        width: "85%",
        borderRadius: 10,
        padding: "2%",
        backgroundColor: "#FFF",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        marginTop: "2%",
    },
    bottom_item_group: {
        flexDirection: "row",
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
