import React, { useCallback, useRef, useState } from "react";
import {
    View,
    Image,
    Text,
    TextInput,
    Pressable,
    TouchableOpacity,
    Alert,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import CalendarPicker from "react-native-calendar-picker";
import styles from "./styles";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import Loader from "../../../../components/loader";

import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { makeRescheduleAPIRequest } from "../../../../redux/action/rescheduleAction";
import Toast from "react-native-root-toast";
import { moderateScale, verticalScale } from "../../../../constants/responsive";
import { colors } from "../../../../constants/colors";
import moment from "moment";
import {
    setShowEndPicker,
    setShowStartPicker,
} from "../../../../redux/reducers/reschedule";

const weekdays = ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"];
const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

const Reschedule = ({ route, navigation }) => {
    const { item } = route.params;
    const showPickerStart = useSelector(
        state => state.rescheduleReducer.showPickerStart
    );
    const showPickerEnd = useSelector(
        state => state.rescheduleReducer.showPickerEnd
    );

    const [startTime, setStartTime] = useState("Start Time");
    const [gigDate, setGigDate] = useState(new Date());
    const [gigEndDate, setGigEndDate] = useState(new Date());
    const originalDate = useRef(new Date());
    const [endTime, setEndTime] = useState("End Time");
    const dispatch = useDispatch();
    const [text, setText] = useState("");

    function onEndTimeChange(newDate) {
        dispatch(setShowEndPicker(false));
        const currentTime = moment(newDate).format("hh:mm A");
        if (startTime == "Start Time") {
            Toast.show("Please select start time first", {
                duration: 5000,
            });
        } else if (
            moment(currentTime, "hh:mm A").isBefore(
                moment(startTime, "hh:mm A")
            )
        ) {
            Toast.show("End Time should be grater", {
                duration: 5000,
            });
        } else if (
            moment(currentTime, "hh:mm A").isSame(moment(startTime, "hh:mm A"))
        ) {
            Toast.show("End Time and Start Time could not be same", {
                duration: 5000,
            });
        } else {
            setEndTime(currentTime);
        }
    }

    function onReschedule() {
        Alert.alert(
            "This will change the original gig time too.",
            "Are you sure you want to continue?",
            [
                {
                    text: "Yes, continue",
                    onPress: rescheduleGig,
                    style: "default",
                },
                { text: "Cancel", style: "cancel" },
            ]
        );
    }

    function validateReschedule() {
        if (gigDate === originalDate.current) {
            Toast.show("please select start date", {
                duration: 5000,
            });
            return;
        } else if (gigEndDate === originalDate.current) {
            Toast.show("please select end date", {
                duration: 5000,
            });
            return;
        } else if (startTime == "Start Time") {
            Toast.show("Please select start time", {
                duration: 5000,
            });
            return;
        } else if (endTime == "End Time") {
            Toast.show("Please select end date", {
                duration: 5000,
            });
            return;
        } else if (!text) {
            Toast.show("Please enter Reason of cancelation", {
                duration: 5000,
            });
            return;
        }
        onReschedule();
    }

    function rescheduleGig() {
        var tempEndDate = gigEndDate ? gigEndDate : gigDate;

        let params = {
            gigId: item._id,
            title: item.title,
            description: item.description,
            category: item.category,
            address: item.address,
            price: item.price,
            isPriceNegotiable: item.isPriceNegotiable,
            isShowMobileNo: item.isShowMobileNo,
            isShowLocation: item.isShowLocation,
            comment: text,
            dateTime: ` ${moment(gigDate).format("YYYY/MM/DD")} ${startTime}`,
            endDateTime: `${moment(tempEndDate).format(
                "YYYY/MM/DD"
            )} ${endTime}`,
            isDateTimeFlexible: true,
            isVirtual: item?.isVirtual,
            isInPerson: item?.isInPerson,
            recurringType: item.recurringType,
        };
        dispatch(
            makeRescheduleAPIRequest(params, () => {
                navigation.pop();
            })
        );
    }

    function goBack() {
        navigation.goBack();
    }

    const renderHeader = useCallback(() => {
        return (
            <View style={styles.headerContainer}>
                <TouchableOpacity
                    onPress={goBack}
                    style={styles.backButtonContainer}
                >
                    <Image
                        style={styles.backButtomImageStyle}
                        resizeMode="contain"
                        source={require("../../../../../assets/_ic_back.png")}
                    />
                </TouchableOpacity>
                <Text style={styles.textStyle}>{"Reschedule"}</Text>
                <View style={styles.backButtonContainer2} />
            </View>
        );
    }, []);

    /**
     * @param {Date} date
     * @param {string} type
     */
    function onDateChanges(date, type) {
        if (type === "END_DATE") {
            setGigEndDate(date);
        } else {
            setGigDate(date);
            setGigEndDate(null);
        }
    }

    function startDate() {
        dispatch(setShowStartPicker(true));
    }
    function endDate() {
        dispatch(setShowEndPicker(true));
    }

    function handleConfirm(date) {
        setStartTime(moment(date).format("hh:mm A"));
        setEndTime("End Time");
        dispatch(setShowStartPicker(false));
    }

    function hideDatePicker() {
        dispatch(setShowStartPicker(false));
    }

    function hideEndDatePicker() {
        dispatch(setShowEndPicker(false));
    }

    const renderStartPicker = useCallback(() => {
        return (
            <DateTimePickerModal
                isVisible={showPickerStart}
                // minimumDate={new Date()}
                mode="time"
                value={
                    startTime == "Start Time" ? new Date() : new Date(startTime)
                }
                minuteInterval={15}
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
            />
        );
    }, [showPickerStart]);

    const renderEndPicker = useCallback(() => {
        return (
            <DateTimePickerModal
                isVisible={showPickerEnd}
                // minimumDate={new Date()}
                mode="time"
                minuteInterval={15}
                value={endTime == "End Time" ? new Date() : new Date(endTime)}
                onConfirm={onEndTimeChange}
                onCancel={hideEndDatePicker}
            />
        );
    }, [showPickerEnd]);

    return (
        <View style={{ flex: 1, backgroundColor: "white" }}>
            {renderHeader()}
            <KeyboardAwareScrollView
                style={styles.container2}
                contentContainerStyle={{
                    alignItems: "center",
                    paddingBottom: verticalScale(100),
                }}
            >
                <Text style={styles.topText}>
                    {"Please select new date and time"}
                </Text>
                <View style={{ paddingHorizontal: moderateScale(20) }}>
                    <CalendarPicker
                        startFromMonday={false}
                        style={{ padding: moderateScale(20) }}
                        minDate={new Date()}
                        maxDate={new Date(2050, 1, 1)}
                        weekdays={weekdays}
                        months={months}
                        value={gigDate}
                        previousTitle="Previous"
                        nextTitle="Next"
                        selectedDayColor={"#F65D55"}
                        selectedDayTextColor={colors.BLACK}
                        scaleFactor={375}
                        textStyle={styles.calenderTextStyle}
                        previousComponent={null}
                        dayShape={"circle"}
                        onDateChange={onDateChanges}
                        yearTitleStyle={{ color: "transparent" }}
                        headerTitleFormat={"MMMM"}
                        allowRangeSelection={true}
                        dayLabelsWrapper={styles.dayCalenderLabelsWrapper}
                    />
                </View>
                <View style={styles.dateContainerStyle}>
                    <TouchableOpacity
                        onPress={startDate}
                        style={styles.startDateButtonStyle}
                    >
                        <Text style={styles.startDateButtonText}>
                            {startTime}
                        </Text>
                        <Image
                            style={styles.icon}
                            source={require("../../../../../assets/_ic_time-line.png")}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={endDate}
                        style={styles.startDateButtonStyle}
                    >
                        <Text style={styles.startDateButtonText}>
                            {endTime}
                        </Text>
                        <Image
                            style={styles.icon}
                            source={require("../../../../../assets/_ic_time-line.png")}
                        />
                    </TouchableOpacity>
                </View>
                <View style={styles.row}>
                    <Image
                        style={styles.icon}
                        source={require("../../../../../assets/_ic_baseline-message.png")}
                    />
                    <Text style={styles.reasonText}>Reason for Reschedule</Text>
                </View>
                <TextInput
                    style={styles.input}
                    value={text}
                    onChangeText={setText}
                    multiline={true}
                    textAlignVertical={"top"}
                />

                <Pressable
                    onPress={validateReschedule}
                    style={styles.rescheduleButton}
                >
                    <Text style={styles.rescheduleButtonText}>Reschedule</Text>
                </Pressable>
            </KeyboardAwareScrollView>
            {renderStartPicker()}

            {renderEndPicker()}
            <Loader />
        </View>
    );
};

export default Reschedule;
