// /@ts-check
import { Text, View, StyleSheet, Pressable, FlatList } from "react-native";
import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { useDispatch, useSelector } from "react-redux";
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
import { fontSize } from "../../constants/responsive";
import StudentGig from "../../components/StudentGig";
import { useIsFocused } from "@react-navigation/native";
export default function MyGigs({ navigation, route }) {
    const gigListRef = useRef();
    const [selectedFilter, setSelectedFilter] = useState("Scheduled");
    const scheduledGigs = useSelector(state => state.studentData.scheduledGigs);
    const pendingGigs = useSelector(state => state.studentData.pendingGigs);
    const pastGigs = useSelector(state => state.studentData.pastGigs);
    const isFocused = useIsFocused();
    const [refreshing, setRefreshing] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        if (route?.params?.isFromNotification === true) {
            onPendingPress();
        } else if (route?.params?.isFromNotificationforPast === true) {
            onPastPress();
        } else {
            onSchedulePress();
        }
    }, [isFocused, route]);

    useEffect(() => {
        dispatch(updateGigsIfNecessary);
    }, []);

    useEffect(() => {
        scrollToIndex();
    }, [selectedFilter, scheduledGigs, pendingGigs, pastGigs, route?.params]);

    const scrollToIndex = () => {
        const id = route?.params?.gigId;
        const index = data.findIndex(gig => gig._id === id);
        if (index >= 0) {
            gigListRef.current?.scrollToIndex({
                index: index,
                animated: true,
            });
        }
    };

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

            <Text style={styles.totalGigsTxt}>Total Gigs ({data.length})</Text>

            <FlatList
                ref={gigListRef}
                data={data}
                renderItem={({ item }) => (
                    <StudentGig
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
                initialScrollIndex={0}
                onScrollToIndexFailed={info => {
                    const wait = new Promise(resolve =>
                        setTimeout(resolve, 500)
                    );
                    wait.then(() => {
                        scrollToIndex();
                    });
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

const styles = StyleSheet.create({
    activefilterText: {
        color: "#FFF",
        fontFamily: "PoppinsBold",
    },
    inactiveFilterText: {
        color: "#263238",
        fontFamily: "Poppins",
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
        letterSpacing: 0.13,
        width: "85%",
        marginLeft: 15,
    },
    totalGigsTxt: {
        color: "#000",
        fontFamily: "PoppinsSemiBold",
        fontSize: 15,
        lineHeight: 24,
        letterSpacing: -0.09,
        textDecorationLine: "underline",
        alignSelf: "center",
        marginVertical: 15,
    },
});
