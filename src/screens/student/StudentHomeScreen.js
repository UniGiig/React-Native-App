import {
    Text,
    TextInput,
    View,
    Platform,
    StyleSheet,
    FlatList,
    Image,
    Alert,
    Pressable,
    TouchableOpacity,
    Modal,
} from "react-native";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Svg, { Path, G } from "react-native-svg";
import Job from "../../components/Job";
import { useDispatch, useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import constants from "../../constants/constants";
import { subtractDateAndFormat } from "../../utils/date";
import * as Location from "expo-location";
import {
    updateGigsIfNecessary,
    updateOtherGigsIfNecessary,
} from "../../redux/reducers/studentDataReducer";
import { moderateScale, verticalScale } from "../../constants/responsive";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import messaging from "@react-native-firebase/messaging";
import { makeGetNotificationAPIRequest } from "../../redux/action/notificationAction";
import firestore from "@react-native-firebase/firestore";
import StudentGig from "../../components/StudentGig";
import { colors } from "../../constants/colors";

export default function HomeScreen({ navigation, route }) {
    const dispatch = useDispatch();

    const userDataSelector = createSelector(
        [
            state => state.auth.tokenData,
            state => state.auth.status,
            state => state.auth.token,
            state => state.auth.profileInfo,
        ],
        (tokenData, status, token, profileInfo) => ({
            ...tokenData,
            status,
            token,
            profileInfo,
        })
    );

    route?.params?.message &&
        Alert.alert(route.params.message.title, route.params.message.body);

    if (route?.params?.message) {
        route.params.message = null;
    }

    const [sortBestMatches, setSortBestMatches] = useState(false);
    const [query, setQuery] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState("");
    const [isPerson, setIsPerson] = useState(false);
    const [virtual, setVirtual] = useState(false);

    const handleItemSelect = itemName => {
        setShowModal(false);
        if (itemName === "InPerson") {
            setIsPerson(true);
            setVirtual(false);
            setSelectedItem("In Person");
        } else if (itemName === "Virtual") {
            setIsPerson(false);
            setVirtual(true);
            setSelectedItem("Virtual");
        } else if (itemName === "Both") {
            setIsPerson(true);
            setVirtual(true);
            setSelectedItem("In Person and Virtual");
        }
    };

    const clearSelectedItem = () => {
        setIsPerson(false);
        setVirtual(false);
        setSelectedItem(null);
    };

    const token = useSelector(state => state.auth.token);
    const userId = useSelector(state => state.auth.tokenData._id);
    const userData = useSelector(userDataSelector);
    // const [DATA, setData] = useState([])
    const [allGigs, setAllGigs] = useState([]);
    const { studentActiveGigs, studentScheduledGigs } = useSelector(
        state => state.studentData
    );

    useEffect(() => {
        let gigs = [...studentScheduledGigs, ...studentActiveGigs];
        setAllGigs(gigs);
        console.log(JSON.stringify(studentActiveGigs));
    }, [studentActiveGigs, studentScheduledGigs]);

    const DATA = (query || selectedItem ? filteredData : allGigs).map(item => ({
        ...item,
        date: new Date(item.dateTime),
        duration: subtractDateAndFormat(
            new Date(item.endDateTime),
            new Date(item.dateTime)
        ),
    }));
    const [refreshing, setRefreshing] = useState(false);

    const [location, setLocation] = useState(null);
    const [address, setAddress] = useState("");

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
                    .where("userId", "==", userId)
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
        dispatch(updateGigsIfNecessary);
        dispatch(updateOtherGigsIfNecessary);
        (async () => {
            // const permission = await Location.getForegroundPermissionsAsync()
            const permission =
                await Location.requestForegroundPermissionsAsync();
            if (!permission.granted) {
                // Don't ask for permissions on screen navigation.
                return;
            }
            const location = await Location.getCurrentPositionAsync({});
            setLocation(location);
        })();
    }, []);

    useEffect(() => {
        if (token) {
            requestUserPermission();
        }
    }, [token]);

    useEffect(() => {
        // if (query || selectedItem) {
        if (query || selectedItem) {
            const url = query
                ? `?search=${query}&isInPerson=${isPerson}&isVirtual=${virtual}`
                : `?isInPerson=${isPerson}&isVirtual=${virtual}`;
            apis.getApiCall(
                `${endpoints.student.redux}`,
                url,
                token,
                res => {
                    let gigList = [
                        ...res?.data?.data?.scheduledGigs?.data,
                        ...res?.data?.data?.activeGigs?.data,
                    ];
                    setFilteredData(gigList);
                }
                // e => Toast.show(e)
            );
        }
    }, [query, selectedItem]);

    useEffect(() => {
        (async () => {
            if (location?.coords) {
                const { coords } = location;

                // It's free, but it's slow
                const response = await Location.reverseGeocodeAsync(coords);
                setAddress(
                    response[0].name +
                        ", " +
                        response[0].city +
                        ", " +
                        response[0].region +
                        ", " +
                        response[0].postalCode
                );
            }
        })();
    }, [location?.coords?.latitude, location?.coords?.longitude]);

    const getCurrentLocation = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
            setErrorMsg("Permission to access location was denied");
            return;
        }

        let location = await Location.getCurrentPositionAsync({});
        setLocation(location);
    };

    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            dispatch(makeGetNotificationAPIRequest(false));
        });
        return unsubscribe;
    }, [navigation]);

    useEffect(() => {
        const unsubscribe = messaging().onMessage(async => {
            dispatch(makeGetNotificationAPIRequest(false));
        });
        return unsubscribe;
    }, []);

    return (
        <FlatList
            data={DATA}
            renderItem={({ item }) =>
                item?.applyStatus === "scheduled" ? (
                    <StudentGig
                        data={item}
                        isScheduled={true}
                        navigation={navigation}
                    />
                ) : (
                    <Job
                        data={item}
                        userData={userData}
                        navigation={navigation}
                    />
                )
            }
            ListHeaderComponent={
                <Header
                    sortBestMatches={sortBestMatches}
                    setSortBestMatches={setSortBestMatches}
                    rawAddress={address}
                    setRawAddress={setAddress}
                    getCurrentLocation={getCurrentLocation}
                    navigation={navigation}
                    query={query}
                    setQuery={setQuery}
                    setShowModal={setShowModal}
                    showModal={showModal}
                    selectedItem={selectedItem}
                    handleItemSelect={handleItemSelect}
                    clearSelectedItem={clearSelectedItem}
                />
            }
            onRefresh={() => {
                setRefreshing(true);
                dispatch(updateOtherGigsIfNecessary);
                setRefreshing(false);
            }}
            refreshing={refreshing}
            contentContainerStyle={{ backgroundColor: colors.BACKGROUND }}
        />
    );
}

export function Header({
    sortBestMatches,
    setSortBestMatches,
    rawAddress,
    setRawAddress,
    getCurrentLocation,
    navigation,
    query,
    setQuery,
    setShowModal,
    showModal,
    selectedItem,
    handleItemSelect,
    clearSelectedItem,
}) {
    const notificationUnreadCount = useSelector(
        state => state.notificationSlice.notificationUnreadCount
    );
    const queryfinal = useRef({
        key: constants.googleAPIKey,
        language: "en",
    }).current;
    return (
        <View style={{ flex: 1 }}>
            <View
                style={{
                    flexDirection: "row",
                    marginTop: verticalScale(10),
                    marginHorizontal: "2%",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        marginHorizontal: "2%",
                    }}
                    onPress={getCurrentLocation}
                >
                    <G fill="#000" fillOpacity={0.73}>
                        <Path d="M12 20.25c-4.55 0-8.25-3.7-8.25-8.25S7.45 3.75 12 3.75s8.25 3.7 8.25 8.25-3.7 8.25-8.25 8.25zm0-15c-3.72 0-6.75 3.03-6.75 6.75s3.03 6.75 6.75 6.75 6.75-3.03 6.75-6.75S15.72 5.25 12 5.25z" />
                        <Path d="M12 15.75c-2.07 0-3.75-1.68-3.75-3.75 0-2.07 1.68-3.75 3.75-3.75 2.07 0 3.75 1.68 3.75 3.75 0 2.07-1.68 3.75-3.75 3.75zm0-6c-1.24 0-2.25 1.01-2.25 2.25s1.01 2.25 2.25 2.25 2.25-1.01 2.25-2.25S13.24 9.75 12 9.75zM12 4.75c-.41 0-.75-.34-.75-.75V2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM4 12.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75zM12 22.75c-.41 0-.75-.34-.75-.75v-2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM22 12.75h-2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75z" />
                    </G>
                </Svg>

                <GooglePlacesAutocomplete
                    enablePoweredByContainer={false}
                    // query={{ key: constants.googleAPIKey, language: "en" }} // that is Aarav's API token
                    query={queryfinal} // that is Aarav's API token
                    onPress={(data, detail) => {
                        // setAddress(data.description)
                        setRawAddress(data.description);
                    }}
                    styles={{
                        textInput: {
                            alignSelf: "center",
                            height: verticalScale(40),
                            borderColor: "rgba(0, 0, 0, 0.24)",
                            borderWidth: 1,
                            borderRadius: 9,
                        },
                    }}
                    placeholder={"Address"} // text input placeholder attribute goes here
                    textInputProps={{
                        value: rawAddress,
                        defaultValue: rawAddress,
                        onChangeText: setRawAddress,
                    }}
                />
                <View
                    style={{
                        height: verticalScale(20),
                        width: moderateScale(20),
                        marginHorizontal: "4%",
                    }}
                >
                    <Pressable
                        onPress={() => navigation.navigate("Notification")}
                    >
                        {notificationUnreadCount > 0 && (
                            <View
                                style={{
                                    backgroundColor: "red",
                                    height: 20,
                                    width: 20,
                                    borderRadius: 100,
                                    justifyContent: "center",
                                    alignItems: "center",
                                    position: "absolute",
                                    left: 12,
                                    bottom: 18,
                                    zIndex: 10,
                                }}
                            >
                                <Text
                                    style={{
                                        color: "#fff",
                                        fontSize: 12,
                                        fontFamily: "PoppinsBold",
                                    }}
                                >
                                    {notificationUnreadCount}
                                </Text>
                            </View>
                        )}
                        <Image
                            style={{
                                height: verticalScale(25),
                                width: moderateScale(25),
                            }}
                            resizeMode="contain"
                            source={require("../../../assets/_ic_bell.png")}
                        />
                    </Pressable>
                </View>
            </View>

            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <View
                    style={{ width: "88%", marginTop: "2%", marginLeft: "4%" }}
                >
                    <TextInput
                        style={{
                            paddingLeft: 20,
                            fontSize: 16,
                            width: "88%",
                            fontStyle: "normal",
                            fontWeight: "400",
                            letterSpacing: -0.08,
                            borderWidth: 1,
                            borderColor: "rgba(0, 0, 0, 0.3)",
                            borderRadius: 12,
                            padding: 5,
                            height: verticalScale(38),
                            alignSelf: "center",
                        }}
                        placeholder="Search Gigs"
                        value={query}
                        onChangeText={setQuery}
                    />
                    <Pressable
                        style={{
                            width: 38,
                            height: 38,
                            borderRadius: 8,
                            backgroundColor: "rgba(0, 0, 0, 0.83)",
                            position: "absolute",
                            right: "7.5%",
                            top: "12%",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        onPress={() => {}}
                    >
                        <Svg
                            width={20}
                            height={20}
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

                <View>
                    <TouchableOpacity
                        onPress={() => setShowModal(true)}
                        style={{
                            marginRight: 18,
                        }}
                    >
                        <Svg
                            xmlns="http://www.w3.org/2000/svg"
                            version="1.1"
                            width="38"
                            height="38"
                            viewBox="0 0 256 256"
                        >
                            <G
                                style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: none; fill-rule: nonzero; opacity: 1;"
                                transform="translate(45.02412451361867 209.97976653696497) rotate(-90) scale(1.83 1.83)"
                            >
                                <Path
                                    d="M 15.205 90 c -1.104 0 -2 -0.896 -2 -2 V 55.115 c 0 -1.104 0.896 -2 2 -2 s 2 0.896 2 2 V 88 C 17.205 89.104 16.31 90 15.205 90 z"
                                    style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                    transform=" matrix(1 0 0 1 0 0) "
                                    stroke-linecap="round"
                                />
                                <Path
                                    d="M 74.795 59.357 c -1.104 0 -2 -0.896 -2 -2 V 2 c 0 -1.104 0.896 -2 2 -2 s 2 0.896 2 2 v 55.357 C 76.795 58.462 75.899 59.357 74.795 59.357 z"
                                    style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                    transform=" matrix(1 0 0 1 0 0) "
                                    stroke-linecap="round"
                                />
                                <Path
                                    d="M 45 90 c -1.104 0 -2 -0.896 -2 -2 V 27.922 c 0 -1.104 0.896 -2 2 -2 s 2 0.896 2 2 V 88 C 47 89.104 46.104 90 45 90 z"
                                    style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                    transform=" matrix(1 0 0 1 0 0) "
                                    stroke-linecap="round"
                                />
                                <Path
                                    d="M 45 29.922 c -5.464 0 -9.91 -4.445 -9.91 -9.91 s 4.445 -9.91 9.91 -9.91 c 5.465 0 9.91 4.445 9.91 9.91 S 50.465 29.922 45 29.922 z M 45 14.103 c -3.259 0 -5.91 2.651 -5.91 5.91 s 2.651 5.91 5.91 5.91 s 5.91 -2.651 5.91 -5.91 S 48.259 14.103 45 14.103 z"
                                    style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                    transform=" matrix(1 0 0 1 0 0) "
                                    stroke-linecap="round"
                                />
                                <Path
                                    d="M 15.205 57.115 c -5.464 0 -9.91 -4.445 -9.91 -9.91 c 0 -5.464 4.445 -9.91 9.91 -9.91 s 9.91 4.445 9.91 9.91 C 25.115 52.67 20.669 57.115 15.205 57.115 z M 15.205 41.295 c -3.259 0 -5.91 2.651 -5.91 5.91 s 2.651 5.91 5.91 5.91 s 5.91 -2.651 5.91 -5.91 S 18.464 41.295 15.205 41.295 z"
                                    style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                    transform=" matrix(1 0 0 1 0 0) "
                                    stroke-linecap="round"
                                />
                                <Path
                                    d="M 74.795 75.177 c -5.464 0 -9.909 -4.445 -9.909 -9.91 c 0 -5.464 4.445 -9.909 9.909 -9.909 c 5.465 0 9.91 4.445 9.91 9.909 C 84.705 70.731 80.26 75.177 74.795 75.177 z M 74.795 59.357 c -3.259 0 -5.909 2.65 -5.909 5.909 s 2.65 5.91 5.909 5.91 s 5.91 -2.651 5.91 -5.91 S 78.054 59.357 74.795 59.357 z"
                                    style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                    transform=" matrix(1 0 0 1 0 0) "
                                    stroke-linecap="round"
                                />
                                <Path
                                    d="M 15.205 41.295 c -1.104 0 -2 -0.896 -2 -2 V 2 c 0 -1.104 0.896 -2 2 -2 s 2 0.896 2 2 v 37.295 C 17.205 40.4 16.31 41.295 15.205 41.295 z"
                                    style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                    transform=" matrix(1 0 0 1 0 0) "
                                    stroke-linecap="round"
                                />
                                <Path
                                    d="M 45 14.103 c -1.104 0 -2 -0.896 -2 -2 V 2 c 0 -1.104 0.896 -2 2 -2 s 2 0.896 2 2 v 10.103 C 47 13.207 46.104 14.103 45 14.103 z"
                                    style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                    transform=" matrix(1 0 0 1 0 0) "
                                    stroke-linecap="round"
                                />
                                <Path
                                    d="M 74.795 90 c -1.104 0 -2 -0.896 -2 -2 V 73.177 c 0 -1.104 0.896 -2 2 -2 s 2 0.896 2 2 V 88 C 76.795 89.104 75.899 90 74.795 90 z"
                                    style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                    transform=" matrix(1 0 0 1 0 0) "
                                    stroke-linecap="round"
                                />
                            </G>
                        </Svg>
                    </TouchableOpacity>
                    <Modal
                        visible={showModal}
                        transparent={true}
                        animationType="fade"
                        onRequestClose={() => setShowModal(false)}
                    >
                        <View
                            style={{
                                position: "absolute",
                                right: "3%",
                                top: "28%",
                            }}
                        >
                            <View
                                style={{
                                    backgroundColor: "white",
                                    padding: 20,
                                }}
                            >
                                <TouchableOpacity
                                    onPress={() => handleItemSelect("InPerson")}
                                >
                                    <Text style={{ marginBottom: 10 }}>
                                        In Person
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => handleItemSelect("Virtual")}
                                >
                                    <Text style={{ marginBottom: 10 }}>
                                        Virtual
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => handleItemSelect("Both")}
                                >
                                    <Text>Both</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </Modal>
                </View>
            </View>

            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginVertical: "2%",
                }}
            >
                <Text
                    style={{
                        color: "rgba(0,0,0,0.71)",
                        fontSize: 16,
                        fontStyle: "normal",
                        fontWeight: 600,
                        lineHeight: 34,
                        letterSpacing: 0.16,
                        marginTop: "2%",
                        marginLeft: "7%",
                    }}
                >
                    Gigs For You
                </Text>

                {selectedItem?.length > 0 && (
                    <View
                        style={{
                            marginTop: 10,
                            marginLeft: "1%",
                            borderWidth: 1,
                            padding: 4,
                            flexDirection: "row",
                            borderRadius: 20,
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <Text
                            style={{
                                color: "rgba(0,0,0,0.71)",
                                fontSize: 14,
                                fontWeight: "bold",
                            }}
                        >
                            {selectedItem}
                        </Text>
                        <TouchableOpacity
                            onPress={clearSelectedItem}
                            style={{ marginLeft: "8%" }}
                        >
                            <Svg
                                xmlns="http://www.w3.org/2000/svg"
                                version="1.1"
                                width="10"
                                height="10"
                                viewBox="0 0 256 256"
                            >
                                <G
                                    style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: none; fill-rule: nonzero; opacity: 1;"
                                    transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)"
                                >
                                    <Path
                                        d="M 3 90 c -0.768 0 -1.536 -0.293 -2.121 -0.879 c -1.172 -1.171 -1.172 -3.071 0 -4.242 l 84 -84 c 1.172 -1.172 3.07 -1.172 4.242 0 c 1.172 1.171 1.172 3.071 0 4.242 l -84 84 C 4.536 89.707 3.768 90 3 90 z"
                                        style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                        transform=" matrix(1 0 0 1 0 0) "
                                        stroke-linecap="round"
                                    />
                                    <Path
                                        d="M 87 90 c -0.768 0 -1.535 -0.293 -2.121 -0.879 l -84 -84 c -1.172 -1.171 -1.172 -3.071 0 -4.242 c 1.171 -1.172 3.071 -1.172 4.242 0 l 84 84 c 1.172 1.171 1.172 3.071 0 4.242 C 88.535 89.707 87.768 90 87 90 z"
                                        style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;"
                                        transform=" matrix(1 0 0 1 0 0) "
                                        stroke-linecap="round"
                                    />
                                </G>
                            </Svg>
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            <View
                style={{
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "center",
                    marginTop: 10,
                }}
            >
                <View
                    style={{
                        width: "80%",
                        flexDirection: "row",
                        justifyContent: "space-between",
                    }}
                >
                    <Pressable
                        style={[
                            styles.selector,
                            !sortBestMatches ? styles.activeSelector : {},
                        ]}
                        onPress={() => setSortBestMatches(false)}
                    >
                        <Text
                            style={[
                                styles.activeTxt,
                                !sortBestMatches
                                    ? { color: colors.BACKGROUND }
                                    : {},
                            ]}
                        >
                            Most Recent
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[
                            styles.selector,
                            sortBestMatches ? styles.activeSelector : {},
                        ]}
                        onPress={() => setSortBestMatches(true)}
                    >
                        <Text
                            style={[
                                styles.activeTxt,
                                sortBestMatches
                                    ? { color: colors.BACKGROUND }
                                    : {},
                            ]}
                        >
                            Best Matches
                        </Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    selector: {
        height: 48,
        width: "46%",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.SECONDORY_COLOR,
    },
    activeSelector: {
        backgroundColor: colors.PRIMARY_COLOR,
        borderColor: colors.PRIMARY_COLOR,
    },
    activeTxt: {
        fontSize: 13,
        fontStyle: "normal",
        letterSpacing: 0.13,
        lineHeight: 34,
        fontWeight: 600,
    },
});
