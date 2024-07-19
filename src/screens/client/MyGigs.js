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
import {
    updatePastGigs,
    updatePastGigsIfNecessary,
    updateRequestGigs,
    updateRequestGigsIfNecessary,
    updateScheduledGigs,
    updateScheduledGigsIfNecessary,
} from "../../redux/reducers/clientDataReducer";
import Loader from "../../components/loader";
import { colors } from "../../constants/colors";
import RequestGig from "../../components/RequestGig";
import ScheduledGig from "../../components/ScheduledGig";
import PastGig from "../../components/PastGig";
import { useIsFocused } from "@react-navigation/native";

export default function MyGigs({ navigation, route }) {
    const gigListRef = useRef();

    const [selectedFilter, setSelectedFilter] = useState("Scheduled");
    const [refreshing, setRefreshing] = useState(false);
    const pastGigs = useSelector(state => state.clientData.pastGigs);
    const scheduleGigs = useSelector(state => state.clientData.scheduledGigs);
    const requestsGigs = useSelector(state => state.clientData.requestsGigs);
    const dispatch = useDispatch();
    const isFocused = useIsFocused();

    useEffect(() => {
        if (route?.params?.isFromNotificationforPast === true) {
            onPastPress();
        } else {
            onSchedulePress();
        }
    }, [isFocused, route]);

    useEffect(() => {
        scrollToIndex();
    }, [selectedFilter, scheduleGigs, pastGigs, requestsGigs, route?.params]);

    const scrollToIndex = () => {
        const id = route?.params?.gigId;
        const index = returnList.findIndex(gig => gig._id === id);
        if (index >= 0) {
            gigListRef.current?.scrollToIndex({
                index: index,
                animated: true,
            });
        }
    };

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
            if (selectedFilter === "Scheduled") {
                return <ScheduledGig data={item} navigation={navigation} />;
            } else if (selectedFilter === "Requests") {
                return (
                    <RequestGig
                        item={{
                            ...item,
                            expiry: new Date(
                                new Date(item.createdAt).getTime() +
                                    1000 * 60 * 60 * 24 * 90
                            ),
                        }}
                        navigation={navigation}
                    />
                );
            } else {
                return <PastGig data={item} navigation={navigation} />;
            }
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
                    fontFamily: "PoppinsBold",
                    fontSize: 15,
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
                ref={gigListRef}
                data={returnList}
                renderItem={renderList}
                refreshing={refreshing}
                onRefresh={onRefresh}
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
            <Loader />
        </>
    );
}

const styles = StyleSheet.create({
    activefilterText: {
        color: "#FFF",
        fontFamily: "PoppinSemiBold",
    },
    inactiveFilterText: {
        color: "#263238",
        fontFamily: "Poppins",
    },
    baseFilterText: {
        lineHeight: 34,
        letterSpacing: 0.13,
        alignSelf: "center",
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
        fontFamily: "PoppinsSemiBold",
        fontSize: 13,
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
        letterSpacing: 0.15,
        marginLeft: 7,
    },
});
