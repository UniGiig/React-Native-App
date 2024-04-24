// /@ts-check
import { Text, View, StyleSheet, Pressable, FlatList } from "react-native";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import Svg, { Path, G } from "react-native-svg";
import { useDispatch, useSelector } from "react-redux";
import { subtractDateAndFormat } from "../../utils/date";
import {
    chat,
    createChatThreadIfNessacaryThunk,
} from "../../utils/handleSetup";
import constants from "../../constants/constants";
import {
    updatePastGigs,
    updatePastGigsIfNecessary,
    updateRequestGigs,
    updateRequestGigsIfNecessary,
    updateScheduledGigs,
    updateScheduledGigsIfNecessary,
} from "../../redux/reducers/clientDataReducer";
import moment from "moment";
import Loader from "../../components/loader";
import { Image } from "expo-image";
import { colors } from "../../constants/colors";
import RequestGig from "../../components/RequestGig";
import ScheduledGig from "../../components/ScheduledGig";

export default function MyGigs({ navigation, route }) {
    const [selectedFilter, setSelectedFilter] = useState("Scheduled");
    const [refreshing, setRefreshing] = useState(false);
    const pastGigs = useSelector(state => state.clientData.pastGigs);
    const scheduleGigs = useSelector(state => state.clientData.scheduledGigs);
    const requestsGigs = useSelector(state => state.clientData.requestsGigs);
    const applicants = useSelector(state => state.clientData.applicants);
    const dispatch = useDispatch();

    // This represents what the code expects to see in each gig object
    const tmpData = [].map(item => ({
        ...item,
        userId: applicants?.[item._id]?.[0],
        date: new Date(item.dateTime),
        endDateTime: new Date(item.endDateTime),
        // expiry: new Date(
        //     new Date(item.createdAt).getTime() + 1000 * 60 * 60 * 24 * 15
        // ),
        profilePic: applicants?.[item?._id]?.[0]?.profilePicture
            ? { uri: applicants[item._id][0]?.profilePicture }
            : constants.defaultProfilePic,
        name:
            applicants?.[item._id]?.[0]?.firstName +
            " " +
            applicants?.[item._id]?.[0]?.lastName,
    }));

    useEffect(() => {
        //callApi()
        onSchedulePress();
    }, []);

    const renderCount = useMemo(() => {
        if (selectedFilter === "Scheduled") {
            return scheduleGigs.length;
        } else if (selectedFilter === "Requests") {
            return requestsGigs.length;
        } else {
            return pastGigs.length;
        }
    }, [scheduleGigs, pastGigs, requestsGigs, selectedFilter]);

    const returnList = useMemo(() => {
        if (selectedFilter === "Scheduled") {
            return scheduleGigs;
        } else if (selectedFilter === "Requests") {
            return requestsGigs;
        } else {
            return pastGigs;
        }
    }, [scheduleGigs, pastGigs, requestsGigs, selectedFilter]);

    const renderList = useCallback(
        ({ item, index }) => {
            let GigsContainer;
            if (selectedFilter === "Scheduled") {
                return <ScheduledGig data={item} navigation={navigation} />;
            } else if (selectedFilter === "Requests") {
                return (
                    <RequestGig
                        item={{
                            ...item,
                            expiry: new Date(
                                new Date(item.createdAt).getTime() +
                                    1000 * 60 * 60 * 24 * 30
                            ),
                        }}
                        navigation={navigation}
                    />
                );
            } else {
                GigsContainer = GigsPast;
            }
            return (
                <GigsContainer
                    gigStatus={selectedFilter}
                    data={item}
                    navigation={navigation}
                />
            );
        },
        [selectedFilter, scheduleGigs, pastGigs, requestsGigs]
    );

    function onSchedulePress() {
        setSelectedFilter("Scheduled");
        dispatch(updateScheduledGigsIfNecessary);
    }

    function onRequestsPress() {
        setSelectedFilter("Requests");
        dispatch(updateRequestGigsIfNecessary);
    }

    function onPastPress() {
        setSelectedFilter("Past");
        dispatch(updatePastGigsIfNecessary);
    }
    function onRefresh() {
        setRefreshing(true);
        if (selectedFilter === "Scheduled") {
            dispatch(updateScheduledGigs);
        } else if (selectedFilter === "Requests") {
            dispatch(updateRequestGigs);
        } else {
            dispatch(updatePastGigs);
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
                    backgroundColor: colors.BACKGROUND,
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
                        onPress={onRequestsPress}
                        style={[
                            styles.baseFilterView,
                            selectedFilter === "Requests"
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
                                selectedFilter === "Requests"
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
                {"Total Gigs "}
                {renderCount}
            </Text>

            <FlatList
                data={returnList}
                renderItem={renderList}
                refreshing={refreshing}
                onRefresh={onRefresh}
            />
            <Loader />
        </>
    );
}

function GigsPast({ data: contents, navigation }) {
    const dispatch = useDispatch();

    return (
        <Pressable
            style={styles.container}
            onPress={e => {
                navigation.navigate("ViewGigClient", {
                    gigId: contents._id,
                    gigData: contents,
                });
            }}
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
                    <View>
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
                            {contents.title}
                        </Text>
                    </View>

                    {/* <View style={{ flexDirection: "row" }}>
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
                                paddingLeft: 10,
                            }}
                        >
                            {subtractDateAndFormat(
                                new Date(contents.endDateTime),
                                new Date(contents.dateTime)
                            )}
                        </Text>
                    </View> */}
                </View>
                {/* <Pressable
                    style={{
                        marginTop: "3%",
                        width: "30%",
                        alignItems: "center",
                    }}
                    onPress={e => {
                        navigation.navigate("Profile Screen", {
                            userId: contents.students?._id,
                        });
                    }}
                >
                    <Image
                        source={
                            contents.students?.profilePicture
                                ? { uri: contents.students?.profilePicture }
                                : constants.defaultProfilePic
                        }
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
                        {contents.students?.firstName}
                    </Text>
                </Pressable> */}
            </View>

            {/* <View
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
            </View> */}

            {/* <View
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
                        fontWeight: "400",
                        lineHeight: 34,
                        letterSpacing: 0.13,
                        paddingLeft: 10,
                    }}
                >
                    {moment(contents.endDateTime).format("h:mm: a")}
                </Text>
            </View> */}

            {/* {contents.address ? (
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
            ) : null} */}

            <View
                style={{
                    width: "100%",
                    paddingVertical: 10,
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                    backgroundColor: "rgba(0,0,0,0.79)",
                    marginTop: "2%",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-evenly",
                }}
            >
                <Pressable
                    onPress={e => {
                        // TODO: Make this work
                        dispatch(
                            createChatThreadIfNessacaryThunk(
                                contents._id,
                                contents,
                                contents.title,
                                contents.students?._id,
                                {
                                    name:
                                        contents.students.firstName +
                                        " " +
                                        contents.students.lastName,
                                    profilePicture:
                                        contents.students.profilePicture,
                                    pushNotificationKey:
                                        contents?.students?.pushNotificationKey,
                                }
                            )
                        );
                        navigation.navigate(
                            "Chat Screen",
                            chat(
                                contents._id,
                                contents,
                                contents.students?._id,
                                contents.title,
                                contents.students?.firstName,
                                false,
                                contents?.students?.pushNotificationKey
                            ).data
                        );
                    }}
                >
                    {/* <Svg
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
                    </Svg> */}
                    <Text style={{ color: colors.BACKGROUND }}>View Gig</Text>
                </Pressable>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    activefilterText: {
        color: "#FFF",
        fontWeight: "700",
    },
    inactiveFilterText: {
        color: "#263238",
        fontWeight: "700",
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
        backgroundColor: colors.BACKGROUND,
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
        width: "85%",
        borderRadius: 10,
        backgroundColor: colors.BACKGROUND,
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
        justifyContent: "space-between",
    },
    firstNameTxt: {
        color: "#000",
        fontFamily: "Poppins",
        fontSize: 13,
        fontStyle: "normal",
        fontWeight: "700",
        lineHeight: 20,
        letterSpacing: -0.078,
        textAlign: "center",
        marginTop: 6,
    },
    gigFooter: {
        width: "100%",
        paddingVertical: 10,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        backgroundColor: colors.SECONDORY_COLOR,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 10,
    },
    footerBtnTxt: {
        color: colors.BACKGROUND,
        fontFamily: "Poppins",
        fontSize: 13,
        fontStyle: "normal",
        fontWeight: "400",
        letterSpacing: 0.15,
        marginLeft: 7,
    },
});
