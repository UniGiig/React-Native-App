import {
    Text,
    View,
    FlatList,
    TextInput,
    StyleSheet,
    Pressable,
    Alert,
} from "react-native";
import React, { useEffect, useMemo, useState } from "react";
import Svg, { Path, G } from "react-native-svg";
import apis from "../../../../api_services/apis";
import { endpoints } from "../../../../api_services/endpoints";
import messaging from "@react-native-firebase/messaging";
import { useDispatch, useSelector } from "react-redux";
import {
    subtractDateAndFormat,
    subtractDateAndFormatNoNegative,
} from "../../../../utils/date";
import useSelect from "./selector";
import {
    updateRequestGigs,
    updateRequestGigsIfNecessary,
} from "../../../../redux/reducers/clientDataReducer";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { updateProfileInfoIfNessacary } from "../../../../redux/reducers/authReducer";
import { makeGetNotificationAPIRequest } from "../../../../redux/action/notificationAction";
import { capitalizeFirstLetter } from "../../../../utils/handleSetup";
import firestore from "@react-native-firebase/firestore";

export default function ClientHomeScreen({ navigation }) {
    const notificationUnreadCount = useSelector(
        state => state.notificationSlice.notificationUnreadCount
    );
    const [refreshing, setRefreshing] = useState(false);
    const [page, setPage] = useState(0);
    const dispatch = useDispatch();
    const token = useSelector(state => state.auth.token);
    const name = useSelector(
        state =>
            state.auth.profileInfo?.firstName +
            " " +
            state.auth.profileInfo?.lastName
    );
    const userId = useSelector(state => state.auth.tokenData._id);
    const [query, setQuery] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    useEffect(() => {
        query &&
            apis.getApiCall(
                endpoints.client.clientRequest,
                "?search=" + query,
                token,
                res => {
                    setFilteredData(res.data.data.data);
                }
            );
    }, [query]);

    /**
     * @type {Object<import("../../../../redux/reducers/clientDataReducer").Gig>}
     */
    const list = useSelect();

    const tmpData = (query ? filteredData : Object.values(list)).map(item => ({
        ...item,
        expiry: new Date(
            new Date(item.createdAt).getTime() + 1000 * 60 * 60 * 24 * 30
        ),
    }));

    const data = tmpData.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    useEffect(() => {
        if (token) {
            requestUserPermission();
        }
    }, [token]);

    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            dispatch(updateRequestGigs);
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
                        onPress={() => {
                            console.log(data);
                        }}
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
                renderItem={({ item }) => (
                    <Job item={item} navigation={navigation} />
                )}
                refreshing={refreshing}
                onRefresh={() => {
                    setRefreshing(true);
                    dispatch(updateRequestGigs);
                    setRefreshing(false);
                }}
                // persistentScrollbar={true}
                // onEndReached={updatePage}
            />
        </>
    );
}

function Job({ item, navigation }) {
    const showAddress = item?.isShowLocation && item?.address?.length > 0;

    const AddressView = () => {
        return (
            <View style={styles.iconLabelGroup}>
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
                        paddingTop: "2%",
                        letterSpacing: 0.13,
                        paddingLeft: "5%",
                        width: "90%",
                    }}
                >
                    {item.address}
                </Text>
            </View>
        );
    };
    return (
        <Pressable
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
            onPress={() =>
                navigation.navigate("ViewGigClient", {
                    gigId: item._id,
                    gigData: JSON.parse(JSON.stringify(item)),
                })
            }
        >
            <Text
                style={{
                    width: "80%",
                    color: "#000",
                    fontFamily: "Poppins",
                    fontSize: 15,
                    fontStyle: "normal",
                    fontWeight: 700,
                    lineHeight: 24,
                    letterSpacing: -0.09,
                    marginLeft: "-10%",
                    marginTop: "4.5%",
                }}
            >
                {item.title}
            </Text>

            {showAddress ? <AddressView /> : null}

            <View style={styles.iconLabelGroup}>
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
                        paddingLeft: "5%",
                    }}
                >
                    {subtractDateAndFormatNoNegative(item.expiry, new Date())
                        ? "Expires in " +
                          subtractDateAndFormatNoNegative(
                              item.expiry,
                              new Date()
                          )
                        : "Expired"}
                </Text>
            </View>

            {item?.recurringType ? (
                <View style={styles.iconLabelGroup}>
                    <Entypo name="cycle" size={17} color="black" />
                    <Text
                        style={{
                            color: "#263238",
                            fontFamily: "Poppins",
                            fontSize: 13,
                            fontStyle: "normal",
                            fontWeight: 400,
                            lineHeight: 34,
                            letterSpacing: 0.13,
                            paddingLeft: "5%",
                        }}
                    >
                        {capitalizeFirstLetter(item?.recurringType)}
                    </Text>
                </View>
            ) : undefined}
            <Text
                style={{
                    color: "#263238",
                    fontFamily: "Poppins",
                    fontSize: 11,
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: 34,
                    letterSpacing: 0.11,
                    alignSelf: "flex-end",
                    paddingRight: "2%",
                }}
            >
                Posted{" "}
                {subtractDateAndFormat(new Date(), new Date(item.createdAt))}{" "}
                ago
            </Text>
            <Pressable
                onPress={() => {
                    navigation.navigate("Applicants Screen", {
                        gigId: item._id,
                        gigTitle: item.title,
                    });
                }}
                style={{
                    width: "100%",
                    paddingVertical: "2%",
                    borderRadius: (0, 0, 10, 10),
                    backgroundColor: "rgba(237.5,64.5,49,1)",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Svg
                    width={31}
                    height={31}
                    viewBox="0 0 31 31"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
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
                    }}
                >
                    View Applicants ({item.appliedUsers})
                </Text>
            </Pressable>
        </Pressable>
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
