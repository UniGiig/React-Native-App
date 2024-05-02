import {
    Text,
    View,
    FlatList,
    TextInput,
    StyleSheet,
    Pressable,
    Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import Svg, { Path, G } from "react-native-svg";
import apis from "../../../../api_services/apis";
import { endpoints } from "../../../../api_services/endpoints";
import messaging from "@react-native-firebase/messaging";
import { useDispatch, useSelector } from "react-redux";
import {
    updateHomeGigs,
    updateRequestGigsIfNecessary,
} from "../../../../redux/reducers/clientDataReducer";
import { Ionicons } from "@expo/vector-icons";
import { updateProfileInfoIfNessacary } from "../../../../redux/reducers/authReducer";
import { makeGetNotificationAPIRequest } from "../../../../redux/action/notificationAction";
import firestore from "@react-native-firebase/firestore";
import RequestGig from "../../../../components/RequestGig";
import ScheduledGig from "../../../../components/ScheduledGig";

export default function ClientHomeScreen({ navigation }) {
    const dispatch = useDispatch();
    const { homeActiveGigs, homeScheduledGigs } = useSelector(
        state => state.clientData
    );
    const notificationUnreadCount = useSelector(
        state => state.notificationSlice.notificationUnreadCount
    );
    const token = useSelector(state => state.auth.token);
    const name = useSelector(
        state =>
            state.auth.profileInfo?.firstName +
            " " +
            state.auth.profileInfo?.lastName
    );
    const userId = useSelector(state => state.auth.tokenData._id);
    const [refreshing, setRefreshing] = useState(false);
    const [page, setPage] = useState(0);
    const [query, setQuery] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [gigList, setGigList] = useState([]);

    useEffect(() => {
        let gigs = [...homeScheduledGigs, ...homeActiveGigs];
        setGigList(gigs);
    }, [homeActiveGigs, homeScheduledGigs]);

    useEffect(() => {
        query &&
            apis.getApiCall(
                endpoints.client.clientGigs,
                "?search=" + query,
                token,
                res => {
                    let gigs = [
                        ...res?.data?.data?.scheduledGigs?.data,
                        ...res?.data?.data?.activeGigs?.data,
                    ];
                    setFilteredData(gigs);
                }
            );
    }, [query]);

    /**
     * @type {Object<import("../../../../redux/reducers/clientDataReducer").Gig>}
     */
    // const list = useSelect();
    const list = gigList;

    const data = (query ? filteredData : Object.values(list)).map(item => ({
        ...item,
        expiry: new Date(
            new Date(item.createdAt).getTime() + 1000 * 60 * 60 * 24 * 90
        ),
    }));

    // const data = tmpData.sort(
    //     (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    // );

    useEffect(() => {
        if (token) {
            requestUserPermission();
        }
    }, [token]);

    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            dispatch(updateHomeGigs);
            dispatch(makeGetNotificationAPIRequest(false));
        });
        return unsubscribe;
    }, [navigation]);

    useEffect(() => {
        dispatch(updateRequestGigsIfNecessary);
        dispatch(updateProfileInfoIfNessacary);
    }, []);

    async function requestUserPermission() {
        const authStatus = await messaging().requestPermission();
        const enabled =
            authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
            authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        if (!enabled) {
            return;
        }

        if (!messaging().isDeviceRegisteredForRemoteMessages) {
            (async () => await messaging().registerDeviceForRemoteMessages())();
        }
        messaging()
            .getToken()
            .then(async fcmToken => {
                const docRef = await firestore()
                    .collection("chatSession")
                    .where("client_id", "==", userId)
                    .get();

                // Iterate over each document to update pushNotificationKey
                docRef.forEach(async doc => {
                    const data = doc.data();
                    const newData = { ...data };
                    newData[userId].pushNotificationKey = fcmToken;
                    // Update the document in Firestore
                    await doc.ref.update(newData);
                });
                apis.postApiCall(
                    endpoints.shared.pushNotification,
                    { pushKey: fcmToken },
                    token,
                    () => {},
                    () => {}
                );
            });
    }

    useEffect(() => {
        const unsubscribe = messaging().onMessage(async => {
            dispatch(makeGetNotificationAPIRequest(false));
        });
        return unsubscribe;
    }, []);

    const updatePage = () => {
        apis.getApiCallPromise(
            endpoints.client.myGigsPage(page + 1, 20),
            "",
            token,
            res => {
                if (res.data.data.data.length == 0) {
                    return Alert.alert("out of items");
                }
            }
        );
        setPage(page + 1);
    };

    return (
        <>
            <View>
                <View
                    style={{
                        borderBottomEndRadius: 20,
                        borderBottomLeftRadius: 20,
                        backgroundColor: "#FFF",
                        paddingVertical: "4%",
                        paddingHorizontal: "3%",
                        elevation: 5,
                        shadowRadius: 5,
                        shadowOpacity: 0.2,
                        shadowOffset: { width: 0, height: 0 },
                        flexDirection: "row",
                        justifyContent: "space-between",
                    }}
                >
                    <View>
                        <Text
                            style={{
                                color: "rgba(0,0,0,0.71)",
                                fontSize: 15,
                                fontFamily: "Montserrat",
                                fontWeight: "600",
                                marginBottom: "1.5%",
                            }}
                        >
                            Hello
                        </Text>
                        <Text
                            style={{
                                color: "rgba(0,0,0,0.9)",
                                fontSize: 18,
                                fontFamily: "Montserrat",
                                fontWeight: "800",
                            }}
                        >
                            {name}
                        </Text>
                    </View>
                    <View
                        style={{ flexDirection: "row", alignItems: "center" }}
                    >
                        <Pressable
                            onPress={() => navigation.navigate("Notification")}
                        >
                            {notificationUnreadCount > 0 && (
                                <View
                                    style={{
                                        backgroundColor: "red",
                                        height: 16,
                                        width: 16,
                                        borderRadius: 100,
                                        justifyContent: "center",
                                        alignItems: "center",
                                        position: "absolute",
                                        right: 0,
                                        zIndex: 10,
                                    }}
                                >
                                    <Text
                                        style={{
                                            color: "#fff",
                                            fontSize: 8,
                                            fontFamily: "PoppinsBold",
                                        }}
                                    >
                                        {notificationUnreadCount}
                                    </Text>
                                </View>
                            )}
                            <Ionicons
                                name="md-notifications"
                                size={26}
                                color="black"
                            />
                        </Pressable>
                        {/* <Image
                            source={constants.defaultProfilePic}
                            width={10}
                            height={10}
                            style={{
                                borderRadius: 10,
                                // borderWidth: 1,
                                width: moderateScale(35),
                                height: moderateScale(35),
                            }}
                        /> */}
                    </View>
                </View>
                <View style={{ alignItems: "center" }}>
                    <TextInput
                        style={{
                            paddingLeft: 20,
                            width: "80%",
                            fontSize: 16,
                            fontStyle: "normal",
                            fontWeight: "400",
                            letterSpacing: -0.08,
                            marginTop: "8%",
                            borderWidth: 1,
                            borderColor: "black",
                            borderRadius: 12,
                            padding: 5,
                            height: 48,
                            alignSelf: "center",
                        }}
                        placeholder="Search Gigs"
                        value={query}
                        onChangeText={setQuery}
                    />
                    <Pressable
                        style={{
                            width: 48,
                            height: 48,
                            borderRadius: 8,
                            backgroundColor: "rgba(0, 0, 0, 0.83)",
                            position: "absolute",
                            right: "10%",
                            top: "40%",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        onPress={() => {}}
                    >
                        <Svg
                            width={25}
                            height={25}
                            viewBox="0 0 25 25"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <G
                                fillRule="evenodd"
                                clipRule="evenodd"
                                fill="#fff"
                            >
                                <Path d="M10.417 4.167a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5zm-8.334 6.25a8.333 8.333 0 1116.667 0 8.333 8.333 0 01-16.667 0z" />
                                <Path d="M14.063 10.417a3.646 3.646 0 00-3.646-3.646V4.688a5.73 5.73 0 015.729 5.729h-2.084zM16.362 14.888l6.25 6.25-1.474 1.474-6.25-6.25 1.474-1.474z" />
                            </G>
                        </Svg>
                    </Pressable>
                </View>
            </View>

            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Svg
                    width={91}
                    height={1}
                    viewBox="0 0 91 1"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginTop: "5%" }}
                >
                    <Path
                        stroke="#000"
                        strokeOpacity={0.17}
                        d="M0 0.5L91 0.5"
                    />
                </Svg>

                <Text
                    style={{
                        color: "#000",
                        fontFamily: "Poppins",
                        fontSize: 15,
                        fontStyle: "normal",
                        fontWeight: 700,
                        lineHeight: 24,
                        letterSpacing: 0.09,
                        paddingHorizontal: 10,
                        marginTop: "5%",
                    }}
                >
                    Your Gigs
                </Text>

                <Svg
                    width={91}
                    height={1}
                    viewBox="0 0 91 1"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginTop: "5%" }}
                >
                    <Path
                        stroke="#000"
                        strokeOpacity={0.17}
                        d="M0 0.5L91 0.5"
                    />
                </Svg>
            </View>

            <FlatList
                data={data}
                renderItem={({ item }) =>
                    item?.scheduledUser > 0 ? (
                        <ScheduledGig data={item} navigation={navigation} />
                    ) : (
                        <RequestGig item={item} navigation={navigation} />
                    )
                }
                refreshing={refreshing}
                onRefresh={() => {
                    setRefreshing(true);
                    dispatch(updateHomeGigs);
                    setRefreshing(false);
                }}
                // persistentScrollbar={true}
                // onEndReached={updatePage}
            />
        </>
    );
}

const styles = StyleSheet.create({
    iconLabelGroup: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        paddingLeft: "5%",
    },
});
