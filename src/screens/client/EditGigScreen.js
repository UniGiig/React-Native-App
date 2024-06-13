// /@ts-check
import { useEffect, useRef, useState } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    Switch,
    StyleSheet,
    Alert,
    ActivityIndicator,
    Platform,
} from "react-native";
import Svg, { G, Path } from "react-native-svg";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
    fontSize,
    verticalScale,
    windowWidth,
    moderateScale,
} from "../../constants/responsive.js";
import DropDownPicker from "react-native-dropdown-picker";
import { useDispatch, useSelector } from "react-redux";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import constants from "../../constants/constants.js";
import * as Location from "expo-location";
import { colors } from "../../constants/colors.js";
import Checkbox from "expo-checkbox";
import React from "react";
import Toast from "react-native-root-toast";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { endpoints } from "../../api_services/endpoints";
import { foundGig } from "../../redux/reducers/authReducer";
import apis from "../../api_services/apis.js";
import moment from "moment";
import { subtractDateAndFormat } from "../../utils/date.js";

export default function EditGigScreen({ navigation, route }) {
    const { gigId, reduxPath, gigData = {} } = route.params;
    const dispatch = useDispatch();
    const token = useSelector(state => state.auth.token);

    const data =
        useSelector(
            reduxPath || (state => state.clientData.scheduledGigs[gigId])
        ) || gigData;

    const [gigTitle, setGigTitle] = useState(data.title || "");
    const [gigDescription, setGigDescription] = useState(
        data.description || ""
    );
    const [gigPrice, setGigPrice] = useState(data.price.toString() || "0");
    const [flexDate, setFlexDate] = useState(data?.isDateTimeFlexible || false);
    const [isVirtual, setIsVirtual] = useState(data?.isVirtual || false);
    const [inPerson, setInPerson] = useState(data?.isInPerson || false);
    const [isPriceNegotiable, setIsPriceNegotiable] = useState(
        data.isPriceNegotiable || false
    );
    const [showNumber, setShowNumber] = useState(data.isShowMobileNo || false);
    const [showAddress, setShowAddress] = useState(
        data.isShowLocation || false
    );
    const [date, setDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [address, setAddress] = useState(data.address || "");
    const [changes, setChanges] = useState(0);

    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(data?.recurringType);
    const [items, setItems] = useState([
        { label: "One Time", value: "onetime" },
        { label: "Daily", value: "daily" },
        { label: "Weekly", value: "weekly" },
        { label: "Monthly", value: "monthly" },
    ]);
    const [isLoading, setLoading] = useState(false);

    const [location, setLocation] = useState(
        /** @type {Location.LocationObject} */ ({})
    );

    const [isShowStartDate, setShowStartDate] = useState(false);
    const [isShowStartTime, setShowStartTime] = useState(false);
    const [isShowEndDate, setShowEndDate] = useState(false);
    const [isShowEndTime, setShowEndTime] = useState(false);
    const [duration, setDuration] = useState(0);

    const startDateTime = data.dateTime
        ? new Date(data.dateTime)
        : new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

    const endDateTime = data.endDateTime
        ? new Date(data.endDateTime)
        : new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

    const getCurrentLocation = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
            // setErrorMsg("Permission to access location was denied");
            return;
        }

        let location = await Location.getCurrentPositionAsync({});
        setLocation(location);
    };

    const onPostPress = () => {
        setLoading(true);
        const param = {
            title: gigTitle,
            description: gigDescription,
            category: gigData.category,
            address: address,
            price: gigPrice,
            isPriceNegotiable: isPriceNegotiable,
            isShowMobileNo: showNumber,
            recurringType: value,
            isShowLocation: showAddress,
            dateTime: date || startDateTime,
            endDateTime: endDate || endDateTime,
            isDateTimeFlexible: flexDate,
            isVirtual: isVirtual,
            isInPerson: inPerson,
            duration: `${duration} hour(s)`,
        };

        if (value === "onetime" && !flexDate) {
            const startDt = JSON.stringify(date || startDateTime);
            const endDt = JSON.stringify(endDate || endDateTime);
            param.duration = subtractDateAndFormat(
                new Date(JSON.parse(endDt)),
                new Date(JSON.parse(startDt))
            );
        }

        console.log(JSON.stringify(param));
        apis.putApiCall(
            `${endpoints.putGig}${data._id}`,
            param,
            token,
            handleNavigation,
            () => {
                Toast.show("Your gig is successfully updated", {
                    duration: Toast.durations.LONG,
                });
                setLoading(false);
            }
        );
    };

    function handleNavigation() {
        setLoading(false);
        Toast.show("Your gig is successfully posted", {
            duration: Toast.durations.LONG,
        });
        dispatch(foundGig());
        navigation.reset({
            index: 0,
            routes: [
                {
                    name: "Home Stack",
                    params: { screen: "Client Home Screen" },
                },
            ],
        });
    }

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

    const queryfinal = useRef({
        key: constants.googleAPIKey,
        language: "en",
    }).current;

    const checkDuration = () => {
        if (value === "onetime" && !flexDate) {
            return true;
        } else {
            if (duration) {
                return true;
            } else {
                return false;
            }
        }
    };

    return (
        <>
            <KeyboardAwareScrollView
                keyboardDismissMode="interactive"
                keyboardShouldPersistTaps="handled"
                style={{
                    flex: 1,
                    width: windowWidth,
                    paddingHorizontal: moderateScale(30),
                    backgroundColor: "white",
                }}
            >
                <View style={{ flex: 1 }}>
                    <TextInput
                        style={{
                            fontSize: fontSize(10),
                            width: "100%",
                            height: verticalScale(40),
                            borderRadius: 8,
                            borderWidth: 1,
                            borderStyle: "solid",
                            borderColor: "rgba(0, 0, 0, 0.22)",
                            marginTop: 15,
                            paddingLeft: 15,
                            paddingTop: 15,
                        }}
                        placeholder="Gig Title"
                        placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                        multiline={true}
                        value={gigTitle}
                        onChangeText={setGigTitle}
                    />
                    <TextInput
                        style={{
                            fontSize: fontSize(10),
                            width: "100%",
                            height: verticalScale(76),
                            borderRadius: 8,
                            borderWidth: 1,
                            borderStyle: "solid",
                            borderColor: "rgba(0, 0, 0, 0.22)",
                            marginTop: 15,
                            paddingLeft: 15,
                            paddingTop: 15,
                        }}
                        placeholder="Gig Description"
                        placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                        multiline={true}
                        value={gigDescription}
                        onChangeText={setGigDescription}
                    />
                    <DropDownPicker
                        open={open}
                        placeholder="How often do you need this service?"
                        value={value}
                        items={items}
                        setOpen={setOpen}
                        setValue={setValue}
                        setItems={setItems}
                        onChangeValue={value => {
                            if (value !== "onetime") {
                                setFlexDate(true);
                            }
                        }}
                        style={{
                            width: "100%",
                            height: 45,
                            flexShrink: 0,
                            borderRadius: 8,
                            borderWidth: 1,
                            borderStyle: "solid",
                            borderColor: "rgba(0, 0, 0, 0.22)",
                            marginTop: 15,
                            alignSelf: "center",
                        }}
                        containerStyle={{ width: "100%" }}
                    />

                    {value === "onetime" ? (
                        <View
                            style={{
                                flexDirection: "row",
                                width: "100%",
                                justifyContent: "space-between",
                                marginTop: verticalScale(18),
                            }}
                        >
                            <Text
                                style={{
                                    color: "#000000",
                                    fontSize: 13,
                                    fontFamily: "Poppins",
                                    lineHeight: 34,
                                    letterSpacing: 0.13,
                                }}
                            >
                                Flexible with Date and Time{" "}
                            </Text>
                            <Switch
                                value={flexDate}
                                onValueChange={() => {
                                    setFlexDate(!flexDate);
                                    if (flexDate) {
                                        setDuration(0);
                                    }
                                }}
                            />
                        </View>
                    ) : null}

                    {flexDate ? null : (
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: verticalScale(16),
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: fontSize(12),
                                    alignSelf: "center",
                                }}
                            >
                                Start Time
                            </Text>
                            {Platform?.OS === "ios" || isShowStartDate ? (
                                <DateTimePicker
                                    minimumDate={startDateTime}
                                    mode="date"
                                    value={date || startDateTime}
                                    onChange={(_, newDate) => {
                                        setShowStartDate(false);
                                        setDate(newDate);
                                        newDate > endDate &&
                                            setEndDate(
                                                new Date(
                                                    newDate.getTime() +
                                                        60 * 60 * 1000
                                                )
                                            );
                                    }}
                                />
                            ) : null}
                            {Platform?.OS === "ios" || isShowStartTime ? (
                                <DateTimePicker
                                    minimumDate={startDateTime}
                                    mode="time"
                                    value={date || startDateTime}
                                    minuteInterval={15}
                                    onChange={(_, newDate) => {
                                        setShowStartTime(false);
                                        setDate(newDate);
                                        newDate > endDate &&
                                            setEndDate(
                                                new Date(
                                                    newDate.getTime() +
                                                        60 * 60 * 1000
                                                )
                                            );
                                    }}
                                />
                            ) : null}
                            {Platform?.OS === "ios" ? null : (
                                <>
                                    <Pressable
                                        style={styles.dateTime}
                                        onPress={() => {
                                            setShowStartDate(!isShowStartDate);
                                        }}
                                    >
                                        <Text>
                                            {moment(date)?.format(
                                                "DD MMM YYYY"
                                            )}
                                        </Text>
                                    </Pressable>
                                    <Pressable
                                        style={styles.dateTime}
                                        onPress={() =>
                                            setShowStartTime(!isShowStartTime)
                                        }
                                    >
                                        <Text>
                                            {moment(date)?.format("hh:mm A")}
                                        </Text>
                                    </Pressable>
                                </>
                            )}
                        </View>
                    )}

                    {value === "onetime" && !flexDate ? null : (
                        <TextInput
                            style={styles.input}
                            placeholder="Duration in hours"
                            placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                            onChangeText={setDuration}
                            inputMode="decimal"
                        />
                    )}

                    {flexDate ? null : (
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: verticalScale(10),
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: fontSize(12),
                                    alignSelf: "center",
                                }}
                            >
                                End Time
                            </Text>

                            {Platform?.OS === "ios" || isShowEndDate ? (
                                <DateTimePicker
                                    minimumDate={startDateTime}
                                    mode="date"
                                    value={endDate || endDateTime}
                                    onChange={(_, newDate) => {
                                        setShowEndDate(false);
                                        setEndDate(newDate);
                                    }}
                                />
                            ) : null}
                            {Platform?.OS === "ios" || isShowEndTime ? (
                                <DateTimePicker
                                    minimumDate={startDateTime}
                                    mode="time"
                                    minuteInterval={15}
                                    value={endDate || endDateTime}
                                    onChange={(_, newDate) => {
                                        setShowEndTime(false);
                                        setEndDate(newDate);
                                    }}
                                    // Can be simplified a bit, but this works and is a clean
                                    // onChange={(event, time) => setEndDate(new Date(new Date(endDate.getTime()).setHours(time.getHours(), time.getMinutes(), time.getSeconds(), time.getMilliseconds())))}
                                />
                            ) : null}

                            {Platform?.OS === "ios" ? null : (
                                <>
                                    <Pressable
                                        style={styles.dateTime}
                                        onPress={() =>
                                            setShowEndDate(!isShowEndDate)
                                        }
                                    >
                                        <Text>
                                            {moment(endDate)?.format(
                                                "DD MMM YYYY"
                                            )}
                                        </Text>
                                    </Pressable>
                                    <Pressable
                                        style={styles.dateTime}
                                        onPress={() =>
                                            setShowEndTime(!isShowEndTime)
                                        }
                                    >
                                        <Text>
                                            {moment(endDate)?.format("hh:mm A")}
                                        </Text>
                                    </Pressable>
                                </>
                            )}
                        </View>
                    )}
                    <TextInput
                        style={{
                            width: 332,
                            height: 53,
                            borderRadius: 8,
                            borderWidth: 1,
                            borderStyle: "solid",
                            borderColor: "rgba(0, 0, 0, 0.22)",
                            marginTop: 15,
                            paddingLeft: 15,
                            paddingVertical: 5,
                        }}
                        value={gigPrice}
                        placeholder="Hourly Price"
                        placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                        onChangeText={setGigPrice}
                        inputMode="decimal"
                    />
                    <View
                        style={{
                            width: "50%",
                            flexDirection: "row",
                            justifyContent: "flex-start",
                            marginTop: verticalScale(20),
                            alignItems: "center",
                        }}
                    >
                        <Text
                            style={{
                                color: "#000",
                                fontSize: fontSize(12),
                                lineHeight: 34,
                                letterSpacing: 0.13,
                            }}
                        >
                            Price Negotiable{" "}
                        </Text>
                        <Checkbox
                            value={isPriceNegotiable}
                            onValueChange={() =>
                                setIsPriceNegotiable(!isPriceNegotiable)
                            }
                            color={isPriceNegotiable ? "black" : undefined}
                        />
                    </View>

                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            marginTop: verticalScale(6),
                        }}
                    >
                        <View
                            style={{
                                width: "30%",
                                flexDirection: "row",
                                justifyContent: "flex-start",
                                alignItems: "center",
                            }}
                        >
                            <Text
                                style={{
                                    color: "#000",
                                    fontSize: fontSize(12),
                                    lineHeight: 34,
                                    letterSpacing: 0.13,
                                }}
                            >
                                Virtual{" "}
                            </Text>
                            <Checkbox
                                value={isVirtual}
                                onValueChange={() => setIsVirtual(!isVirtual)}
                                color={isVirtual ? "black" : undefined}
                            />
                        </View>

                        <View
                            style={{
                                width: "30%",
                                flexDirection: "row",
                                justifyContent: "flex-start",
                                alignItems: "center",
                            }}
                        >
                            <Text
                                style={{
                                    color: "#000",
                                    fontSize: fontSize(12),
                                    lineHeight: 34,
                                    letterSpacing: 0.13,
                                }}
                            >
                                In Person{" "}
                            </Text>
                            <Checkbox
                                value={inPerson}
                                onValueChange={val => {
                                    if (!val) {
                                        setShowAddress(false);
                                    }
                                    setInPerson(!inPerson);
                                }}
                                color={inPerson ? "black" : undefined}
                            />
                        </View>
                    </View>

                    {inPerson && (
                        <View style={styles.switches}>
                            <Text
                                style={{
                                    color: "#000",
                                    fontSize: fontSize(12),
                                    lineHeight: 34,
                                    letterSpacing: 0.13,
                                }}
                            >
                                Show Gig Address{" "}
                            </Text>

                            <Switch
                                value={showAddress}
                                onValueChange={() =>
                                    setShowAddress(!showAddress)
                                }
                            />
                        </View>
                    )}

                    {showAddress && inPerson ? (
                        <View
                            style={{
                                paddingTop: verticalScale(3),
                                borderWidth: 1,
                                borderRadius: moderateScale(10),
                                borderColor: colors.BLACK,
                                alignItems: "center",
                                justifyContent: "center",
                                width: undefined,
                                alignSelf: "stretch",
                                marginTop: verticalScale(20),
                                flexDirection: "row",
                            }}
                        >
                            <GooglePlacesAutocomplete
                                enablePoweredByContainer={true}
                                query={queryfinal} // that is Aarav's API token
                                onPress={(data, detail) => {
                                    setAddress(data.description);
                                }}
                                placeholder={"Address"} // text input placeholder attribute goes here
                                textInputProps={{
                                    value: address,
                                    defaultValue: address,
                                    onChangeText: newAddress => {
                                        changes > 0 && setAddress(newAddress);
                                        setChanges(c => c + 1);
                                    },
                                }}
                            />
                            <Svg
                                width={24}
                                height={24}
                                viewBox="0 0 24 24"
                                fill="none"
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
                        </View>
                    ) : null}
                    <Pressable
                        style={styles.updateBtn}
                        disabled={isLoading}
                        onPress={() => {
                            if (
                                !(
                                    gigTitle &&
                                    gigPrice &&
                                    gigDescription &&
                                    (!showAddress || address) &&
                                    checkDuration()
                                )
                            ) {
                                Alert.alert(
                                    "One or more required fields are missing"
                                );
                                return;
                            } else if (!isVirtual && !inPerson) {
                                Alert.alert(
                                    "Please select at least one option, Virtual or In Person"
                                );
                                return;
                            } else if (
                                (value !== "onetime" || flexDate) &&
                                !Number(duration)
                            ) {
                                Alert.alert("Duration must be numeric");
                                return;
                            } else if (
                                value === "onetime" &&
                                !flexDate &&
                                (date || startDateTime) >=
                                    (endDate || endDateTime)
                            ) {
                                Alert.alert(
                                    "Start date and time must be before end date and time"
                                );
                                return;
                            }
                            // Toast.show("Gig successfully updated", {
                            //     duration: Toast.durations.LONG,
                            // });
                            onPostPress();
                        }}
                    >
                        {isLoading ? (
                            <ActivityIndicator />
                        ) : (
                            <Text
                                style={{
                                    fontSize: 22,
                                    alignSelf: "center",
                                    color: "#FFF",
                                    fontFamily: "PoppinsSemiBold",
                                }}
                            >
                                Update
                            </Text>
                        )}
                    </Pressable>
                </View>
            </KeyboardAwareScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    option: { fontSize: 20 },
    switches: {
        marginTop: verticalScale(10),
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
    },
    dateTime: {
        backgroundColor: colors.BACKGROUND_LIGHT,
        padding: 10,
        borderRadius: 10,
    },
    input: {
        width: "100%",
        height: 53,
        borderRadius: 8,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(0, 0, 0, 0.22)",
        marginTop: 15,
        paddingLeft: 15,
        paddingVertical: 5,
        fontSize: fontSize(11),
        fontFamily: "Poppins",
    },
    updateBtn: {
        paddingTop: 15,
        width: "100%",
        height: 58,
        backgroundColor: "#F26647",
        alignSelf: "center",
        alignItems: "center",
        borderRadius: 11,
        marginTop: "10%",
        marginBottom: 30,
    },
});
