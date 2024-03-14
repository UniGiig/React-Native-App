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
} from "react-native";
import React, { useEffect, useMemo, useState } from "react";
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

    const token = useSelector(state => state.auth.token);
    const userData = useSelector(userDataSelector);
    // const [DATA, setData] = useState([])
    const reduxGigs = useSelector(state => state.studentData.otherGigs);
    const DATA = (query ? filteredData : reduxGigs).map(item => ({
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
            .then(fcmToken => {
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
        if (query) {
            apis.getApiCall(
                endpoints.student.redux,
                "?search=" + query,
                token,
                res => {
                    setFilteredData(res.data.data.data);
                }
                // e => Toast.show(e)
            );
        }
    }, [query]);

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
        const unsubscribe = messaging().onMessage(async  => {
            dispatch(makeGetNotificationAPIRequest(false));
        });
        return unsubscribe;
    }, []);

    return (
        <FlatList
            data={DATA}
            renderItem={({ item }) => (
                <Job data={item} userData={userData} navigation={navigation} />
            )}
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
                />
            }
            onRefresh={() => {
                setRefreshing(true);
                dispatch(updateOtherGigsIfNecessary);
                setRefreshing(false);
            }}
            refreshing={refreshing}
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
}) {
    const notificationUnreadCount = useSelector(
        state => state.notificationSlice.notificationUnreadCount
    );
    return (
        <>
            <View
                style={{
                    flexDirection: "row",
                    marginTop: verticalScale(10),
                    alignItems: "center",
                }}
            >
                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        padding: "2%",
                        margin: "3%",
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
                    query={{ key: constants.googleAPIKey, language: "en" }} // that is Aarav's API token
                    onPress={(data, detail) => {
                        // setAddress(data.description)
                        setRawAddress(data.description);
                    }}
                    styles={{
                        textInput: {
                            width: undefined,
                            alignSelf: "stretch",
                            height: verticalScale(50),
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
                        marginHorizontal: moderateScale(8),
                    }}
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
                                    right: -5,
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
                        <G fillRule="evenodd" clipRule="evenodd" fill="#fff">
                            <Path d="M10.417 4.167a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5zm-8.334 6.25a8.333 8.333 0 1116.667 0 8.333 8.333 0 01-16.667 0z" />
                            <Path d="M14.063 10.417a3.646 3.646 0 00-3.646-3.646V4.688a5.73 5.73 0 015.729 5.729h-2.084zM16.362 14.888l6.25 6.25-1.474 1.474-6.25-6.25 1.474-1.474z" />
                        </G>
                    </Svg>
                </Pressable>
            </View>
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

            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-evenly",
                    top: "2%",
                }}
            >
                <Text
                    style={[
                        styles.baseSelector,
                        sortBestMatches
                            ? styles.inactiveSelector
                            : styles.activeSelector,
                    ]}
                    onPress={() => setSortBestMatches(false)}
                >
                    Most Recent
                </Text>

                <Text
                    style={[
                        styles.baseSelector,
                        sortBestMatches
                            ? styles.activeSelector
                            : styles.inactiveSelector,
                    ]}
                    onPress={() => setSortBestMatches(true)}
                >
                    Best Matches
                </Text>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    inactiveSelector: {
        color: "rgba(0, 0, 0, 1)",
        // marginTop: "-11.56%",
        // marginLeft: "52.5%",
        borderColor: "black",
    },
    activeSelector: {
        color: "white",
        // marginTop: "4%",
        // marginLeft: "6.5%",
        borderColor: "rgba(273.5,64.5,49,1)",
        overflow: "hidden",
        backgroundColor: "rgba(273.5, 64.5, 49, 1)",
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
    },
    baseSelector: {
        borderWidth: 1,
        borderRadius: 12,
        fontSize: 13,
        fontStyle: "normal",
        height: 48,
        padding: 5,
        width: 166,
        letterSpacing: 0.13,
        textAlign: "center",
        lineHeight: 34,
        fontWeight: 600,
    },
});
