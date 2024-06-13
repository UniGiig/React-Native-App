// /@ts-check
import { useEffect, useRef, useState } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    Switch,
    StyleSheet,
    Image,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { ScrollView } from "react-native";
import Svg, { G, Path } from "react-native-svg";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
    fontSize,
    verticalScale,
    windowWidth,
    moderateScale,
} from "../../../constants/responsive.js";
import DropDownPicker from "react-native-dropdown-picker";
import { updateGigInfo } from "../../../redux/reducers/postScreenReducer.js";
import { useDispatch } from "react-redux";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import constants from "../../../constants/constants.js";
import * as Location from "expo-location";
import { colors } from "../../../constants/colors.js";
import Checkbox from "expo-checkbox";
import React from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { subtractDateAndFormat } from "../../../utils/date.js";
import moment from "moment";

export default function PostScreen({ navigation, route }) {
    const [gigTitle, setGigTitle] = useState("");
    const [gigDescription, setGigDescription] = useState("");
    const [gigPrice, setGigPrice] = useState(0);
    const [date, setDate] = useState(
        new Date(new Date().getTime() + 24 * 60 * 60 * 1000)
    );
    const [flexDate, setFlexDate] = useState(false);
    const [isPriceNegotiable, setIsPriceNegotiable] = useState(false);
    const [isVirtual, setIsVirtual] = useState(false);
    const [inPerson, setInPerson] = useState(false);
    const [showAddress, setShowAddress] = useState(false);
    const [endDate, setEndDate] = useState(
        new Date(new Date().getTime() + 25 * 60 * 60 * 1000)
    );
    const [startTimeChanged, setStartTimeChanged] = useState(false);
    const [endTimeChanged, setEndTimeChanged] = useState(false);
    const [address, setAddress] = useState(route?.params?.address || "");

    const [changes, setChanges] = useState(0);

    const [isShowStartDate, setShowStartDate] = useState(false);
    const [isShowStartTime, setShowStartTime] = useState(false);
    const [isShowEndDate, setShowEndDate] = useState(false);
    const [isShowEndTime, setShowEndTime] = useState(false);

    const dispatch = useDispatch();

    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);
    const [items, setItems] = useState([
        { label: "One Time", value: "onetime" },
        { label: "Daily", value: "daily" },
        { label: "Weekly", value: "weekly" },
        { label: "Monthly", value: "monthly" },
    ]);

    const [location, setLocation] = useState(
        /** @type {Location.LocationObject} */ ({})
    );

    const [duration, setDuration] = useState(0);

    const getCurrentLocation = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
            // setErrorMsg("Permission to access location was denied");
            return;
        }

        let location = await Location.getCurrentPositionAsync({});
        setLocation(location);
    };

    const roundToLast15Minutes = date => {
        // Copy the date to avoid modifying the original
        let roundedDate = new Date(date);

        // Get current minutes
        let minutes = roundedDate.getMinutes();

        // Calculate the remainder when dividing minutes by 15
        let remainder = minutes % 15;

        // Subtract the remainder from the minutes to get the closest last 15-minute interval
        roundedDate.setMinutes(minutes - remainder);

        // Reset seconds and milliseconds to zero for precision
        roundedDate.setSeconds(0);
        roundedDate.setMilliseconds(0);

        return JSON.stringify(roundedDate);
    };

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
                    {/* <Text style={{ color: "#263238", fontSize: 18, fontStyle: "normal", fontWeight: 600, lineHeight: 34, letterSpacing: 0.18 }}>Post a Gig</Text> */}
                    <TextInput
                        style={{
                            fontSize: fontSize(11),
                            fontFamily: "Poppins",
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
                        onChangeText={setGigTitle}
                    />
                    <TextInput
                        style={{
                            fontSize: fontSize(11),
                            fontFamily: "Poppins",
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
                        onChangeText={setGigDescription}
                    />

                    <DropDownPicker
                        open={open}
                        placeholder="How often do you need this service?"
                        placeholderStyle={{
                            color: "grey",
                            fontWeight: "bold",
                        }}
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
                            marginVertical: verticalScale(10),
                            alignSelf: "center",
                        }}
                        textStyle={{
                            fontSize: fontSize(11),
                            fontFamily: "Poppins",
                        }}
                        containerStyle={{ width: "100%" }}
                    />

                    {value === "onetime" ? (
                        <View
                            style={{
                                flexDirection: "row",
                                width: "100%",
                                justifyContent: "space-between",
                                marginVertical: verticalScale(14),
                            }}
                        >
                            <Text
                                style={{
                                    color: "#000000",
                                    lineHeight: 34,
                                    letterSpacing: 0.13,
                                    fontSize: fontSize(12),
                                    fontFamily: "MazzardRegular",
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

                    {flexDate || value !== "onetime" ? null : (
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: verticalScale(10),
                                width: "100%",
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: fontSize(12),
                                    fontFamily: "Poppins",
                                    alignSelf: "center",
                                    width: "24%",
                                }}
                            >
                                Start Time
                            </Text>
                            {Platform?.OS === "ios" || isShowStartDate ? (
                                <DateTimePicker
                                    minimumDate={new Date()}
                                    mode="date"
                                    value={date}
                                    style={{ width: "38%" }}
                                    onChange={(_, newDate) => {
                                        setShowStartDate(false);
                                        setDate(newDate);
                                        newDate &&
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
                                    minimumDate={new Date()}
                                    mode="time"
                                    value={date}
                                    style={{ width: "28%" }}
                                    // Can be simplified a bit, but this works and is a clean
                                    // onChange={(event, time) =>
                                    //     setDate(
                                    //         new Date(
                                    //             new Date(date.getTime()).setHours(
                                    //                 time.getHours(),
                                    //                 time.getMinutes(),
                                    //                 time.getSeconds(),
                                    //                 time.getMilliseconds()
                                    //             )
                                    //         )
                                    //     )
                                    // }
                                    minuteInterval={15}
                                    onChange={(_, newDate) => {
                                        setShowStartTime(false);
                                        setStartTimeChanged(true);
                                        setDate(newDate);
                                        newDate &&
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
                    {/* <Text>{date.toLocaleString()}</Text> */}
                    {flexDate || value !== "onetime" ? null : (
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginTop: verticalScale(10),
                                width: "100%",
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: fontSize(12),
                                    fontFamily: "Poppins",
                                    alignSelf: "center",
                                    width: "24%",
                                }}
                            >
                                End Time
                            </Text>
                            {Platform?.OS === "ios" || isShowEndDate ? (
                                <DateTimePicker
                                    minimumDate={date}
                                    mode="date"
                                    value={endDate}
                                    style={{ width: "38%" }}
                                    onChange={(_, newDate) => {
                                        {
                                            setShowEndDate(false);
                                            setEndDate(newDate);
                                        }
                                    }}
                                />
                            ) : null}

                            {Platform?.OS === "ios" || isShowEndTime ? (
                                <DateTimePicker
                                    minimumDate={date}
                                    mode="time"
                                    minuteInterval={15}
                                    value={endDate}
                                    style={{ width: "28%" }}
                                    onChange={(_, newDate) => {
                                        setShowEndTime(false);
                                        setEndTimeChanged(true);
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

                    {value === "onetime" && !flexDate ? null : (
                        <TextInput
                            style={styles.input}
                            placeholder="Duration in hours"
                            placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                            onChangeText={setDuration}
                            inputMode="decimal"
                        />
                    )}

                    <TextInput
                        style={{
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
                        }}
                        placeholder="Hourly rate in $"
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
                                fontFamily: "MazzardRegular",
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
                                    fontFamily: "MazzardRegular",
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
                                    fontFamily: "MazzardRegular",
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
                    {inPerson ? (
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
                    ) : undefined}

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
                        style={{
                            width: "100%",
                            height: 58,
                            backgroundColor: "#F26647",
                            alignSelf: "center",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 11,
                            marginTop: "10%",
                        }}
                        onPress={() => {
                            if (
                                !(
                                    gigTitle &&
                                    gigPrice &&
                                    gigDescription &&
                                    value &&
                                    (!showAddress || address) &&
                                    checkDuration()
                                )
                            ) {
                                Alert.alert(
                                    "One or more required fields are missing"
                                );
                                return;
                            } else if (date > endDate) {
                                Alert.alert(
                                    "Start date and time must be before end date and time"
                                );
                                return;
                            } else if (!Number(gigPrice)) {
                                Alert.alert("Hourly rate must be numeric");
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
                            }

                            let param = {
                                title: gigTitle,
                                description: gigDescription,
                                dateTimeFlexible: flexDate,
                                startDate: startTimeChanged
                                    ? JSON.stringify(date)
                                    : roundToLast15Minutes(date),
                                endDate: endTimeChanged
                                    ? JSON.stringify(endDate)
                                    : roundToLast15Minutes(endDate),
                                recurringType: value,
                                price: gigPrice,
                                priceNegotiable: isPriceNegotiable,
                                showNumber: false,
                                showAddress: showAddress,
                                isVirtual,
                                isInPerson: inPerson,
                                address,
                                duration: `${duration} hour(s)`,
                            };
                            if (value === "onetime" && !flexDate) {
                                const startDt = startTimeChanged
                                    ? JSON.stringify(date)
                                    : roundToLast15Minutes(date);

                                const endDt = endTimeChanged
                                    ? JSON.stringify(endDate)
                                    : roundToLast15Minutes(endDate);

                                param.duration = subtractDateAndFormat(
                                    new Date(JSON.parse(endDt)),
                                    new Date(JSON.parse(startDt))
                                );
                            }
                            dispatch(updateGigInfo(param));
                            navigation.navigate("Review Post");
                        }}
                    >
                        <Text
                            style={{
                                fontSize: fontSize(20),
                                fontFamily: "MazzardBold1",
                                color: "#FFF",
                            }}
                        >
                            Next
                        </Text>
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
    dateTime: {
        backgroundColor: colors.BACKGROUND_LIGHT,
        padding: 10,
        borderRadius: 10,
    },
});
