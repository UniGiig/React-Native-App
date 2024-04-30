import {
    Text,
    View,
    FlatList,
    Image,
    StyleSheet,
    Pressable,
    Alert,
    TouchableOpacity,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useEffect, useCallback, useState, useMemo, useRef } from "react";
import { setCategory } from "../../../redux/reducers/postScreenReducer";
import { useDispatch, useSelector } from "react-redux";
import { categories } from "../../../../staticData";
import Svg, { Path, G } from "react-native-svg";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import constants from "../../../constants/constants";
import { colors } from "../../../constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import { SharedStyles } from "../../SharedStyles";
import { fontSize } from "../../../constants/responsive";
import {
    updateHomeGigs,
    updatePastGigs,
    updateRequestGigs,
    updateScheduledGigs,
} from "../../../redux/reducers/clientDataReducer";
import { makeGetNotificationAPIRequest } from "../../../redux/action/notificationAction";

export default function HomeScreen({ navigation }) {
    const [location, setLocation] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);
    const [refreshing, setRefreshing] = useState(false);
    const [selected, setSelected] = useState("");
    const data = categories;
    const dispatch = useDispatch();
    const hasGig = useSelector(state => state.auth.hasGigs);
    const notificationUnreadCount = useSelector(
        state => state.notificationSlice.notificationUnreadCount
    );
    const [address, setAddress] = useState("");

    useEffect(() => {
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
        checkForGigs();
    }, []);

    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            // Screen was focused
            dispatch(makeGetNotificationAPIRequest(false));
        });
        return unsubscribe;
    }, [navigation]);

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

    const checkForGigs = (cb = () => {}) => {
        !hasGig && dispatch(updateRequestGigs);
        !hasGig && dispatch(updateScheduledGigs);
        !hasGig && dispatch(updatePastGigs);
        !hasGig && dispatch(updateHomeGigs);
        cb();
    };

    function selectTask(index) {
        setSelected(index);
    }

    const Footer = () => (
        <Pressable
            style={{
                width: "90%",
                alignSelf: "center",
                borderRadius: 50,
                overflow: "hidden",
                margin: 5,
            }}
            onPress={() => {
                const selectedCategory = data[selected]?.title;
                if (!selectedCategory) {
                    Alert.alert("Please select a category");
                    return;
                }
                dispatch(setCategory(selectedCategory));
                navigation.navigate("Post Screen", { address });
            }}
        >
            <LinearGradient
                {...colors.LINEAR_GRADIENT}
                style={SharedStyles.linearGradientButton}
            >
                <Text
                    style={{
                        fontSize: 25,
                        alignItems: "center",
                        color: "#FFF",
                        fontFamily: "PoppinsBold",
                    }}
                >
                    Next
                </Text>
            </LinearGradient>
        </Pressable>
    );

    const renderItem = useCallback(
        ({ item, index }) => {
            return (
                <Pressable
                    onPress={() => selectTask(index)}
                    style={[
                        styles.boxContainer,
                        {
                            backgroundColor:
                                selected === index ? "#F26647" : "white",
                        },
                        item.wide && {
                            width: "92%",
                        },
                    ]}
                >
                    <Image resizeMode="contain" source={item.source} />
                    <Text
                        style={[
                            styles.textStyle,
                            selected === index && styles.selectedTextStyle,
                        ]}
                    >
                        {item.title}
                    </Text>
                </Pressable>
            );
        },
        [selected]
    );

    function onBellPress() {
        navigation.navigate("Notification");
    }

    const queryfinal = useRef({
        key: constants.googleAPIKey,
        language: "en",
    }).current;

    return (
        <View style={{ flex: 1, paddingHorizontal: 10 }}>
            <View style={{ flexDirection: "row", marginTop: "2%" }}>
                <View
                    style={{
                        flexDirection: "row",
                        width: "100%",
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
                        query={queryfinal} // that is Aarav's API token
                        onPress={(data, detail) => {
                            setAddress(data.description);
                        }}
                        placeholder={"Address"} // text input placeholder attribute goes here
                        textInputProps={{
                            value: address,
                            onChangeText: setAddress,
                            defaultValue: address,
                        }}
                    />
                    <TouchableOpacity onPress={onBellPress}>
                        {/* <Image
                            style={{
                                height: verticalScale(20),
                                width: moderateScale(20),
                                marginHorizontal: moderateScale(8),
                            }}
                            resizeMode="contain"
                            source={require("../../../../assets/_ic_bell.png")}
                        /> */}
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
                    </TouchableOpacity>
                </View>
            </View>
            <Text style={{ fontSize: fontSize(18), fontFamily: "PoppinsBold" }}>
                Let's Get Your Tasks Done!
            </Text>

            <Text style={{ fontSize: 20 }}>Hire a Student Today</Text>

            <FlatList
                numColumns={2}
                data={data}
                style={{ flex: 1 }}
                contentContainerStyle={{ alignItems: "center" }}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                // ListFooterComponent={<Footer />}
                refreshing={refreshing}
                onRefresh={() => {
                    setRefreshing(true);
                    checkForGigs(() => setRefreshing(false));
                }}
            />
            <Footer />
        </View>
    );
}

const styles = StyleSheet.create({
    boxContainer: {
        height: 100,
        width: "42%",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.44,
        shadowRadius: 10.32,

        elevation: 16,
        margin: "4%",
        backgroundColor: "#F26647",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    textStyle: {
        fontSize: 15,
        color: "black",
    },
    selectedTextStyle: {
        color: "#FFF",
    },
});
