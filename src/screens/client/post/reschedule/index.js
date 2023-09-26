import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    View,
    Image,
    Text,
    FlatList,
    TextInput,
    Pressable,
    TouchableOpacity
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import CalendarPicker from "react-native-calendar-picker";
import styles from "./styles";
import DateTimePicker from "@react-native-community/datetimepicker";
import Loader from "../../../../components/loader";

import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { makeRescheduleAPIRequest } from "../../../../redux/action/rescheduleAction";
import Toast from "react-native-root-toast";
import { moderateScale, verticalScale } from "../../../../constants/responsive";
import { colors } from "../../../../constants/colors";
import moment from "moment";
import { setShowEndPicker, setShowStartPicker } from "../../../../redux/reducers/reschedule";

const Reschedule = props => {
    const { item } = props.route.params;
    const showPickerStart = useSelector(state => state.rescheduleReducer.showPickerStart);
    const showPickerEnd = useSelector(state => state.rescheduleReducer.showPickerEnd);

    const [startTime, setStartTime] = useState("Start Time");
    const [endTime, setEndTime] = useState("End Time");
    const dispatch = useDispatch();
    const isStartFill = useRef();
    const [text, setText] = useState("");

    function onStartTimeChange(event, newDate) {



        if (event.type === "set" && newDate) {
            setStartTime(moment(newDate).format('hh:mm A'));
            dispatch(setShowStartPicker(false));
        }
    }
    const onEndTimeChange = (event, newDate) => {

        dispatch(setShowEndPicker(false));

        const currenrtTime = moment(newDate).format('hh:mm A')


        if (event.type === "set" && newDate) {

            if (startTime == "Start Time") {
                Toast.show("Please select start time first", {
                    duration: Toast.durations.LONG,
                });
                return
            } else if (moment(currenrtTime, 'hh:mm A').isBefore(moment(startTime, 'hh:mm A'))) {
                Toast.show("End Time should be grater", {
                    duration: Toast.durations.LONG,
                });
                return
            } else if (moment(currenrtTime, 'hh:mm A').isSame(moment(startTime, 'hh:mm A'))) {
                Toast.show("End Time and Start Time could  be same", {
                    duration: Toast.durations.LONG,
                });
                return
            }
            else {
                setEndTime(currenrtTime);
            }
        }
    };
    function getNotificationData() {
        if (!text) {
            Toast.show("Please enter Reason of cancelation", {
                duration: Toast.durations.LONG,
            });
        } else {
            let params = {
                gigId: item.client._id,
                title: item.title,
                description: item.description,
                category: item.category,
                address: item.address,
                price: item.price,
                isPriceNegotiable: item.isPriceNegotiable,
                isShowMobileNo: item.isShowMobileNo,
                isShowLocation: item.isShowLocation,
                comment: text,
                dateTime: item.dateTime,
                endDateTime: item.endDateTime,
                isDateTimeFlexible: item.isDateTimeFlexible,
            };
            dispatch(makeRescheduleAPIRequest(params));
        }
    }
    function goBack() {
        props.navigation.goBack();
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
    });
    function onDateChanges() { }

    const startDate = () => {


        dispatch(setShowStartPicker(true));

    }
    const endDate = () => {


        dispatch(setShowEndPicker(true));
    }

    const renderStartPicker = useCallback(() => {
        return showPickerStart ? <DateTimePicker
            is
            minimumDate={moment(new Date(), 'hh:mm A')}
            mode="time"
            value={
                startTime == "Start Time"
                    ? new Date()
                    : new Date(startTime)
            }
            onChange={onStartTimeChange}
        /> : null
    }, [showPickerStart])
    return (
        <View style={{ flex: 1 }}>
            {renderHeader()}
            <KeyboardAwareScrollView
                style={styles.container2}
                contentContainerStyle={{
                    alignItems: "center",
                    paddingBottom: verticalScale(100),
                }}
            >
                <Text style={styles.text1}>
                    {"Please select new date and time"}
                </Text>
                <View style={{ paddingHorizontal: moderateScale(20) }}>
                    <CalendarPicker
                        startFromMonday={true}
                        style={{ padding: moderateScale(20) }}
                        minDate={new Date()}
                        maxDate={new Date(2050, 6, 3)}
                        weekdays={[
                            "Mon",
                            "Tue",
                            "Wed",
                            "Thur",
                            "Fri",
                            "Sat",
                            "Sun",
                        ]}
                        months={[
                            "January",
                            "Febraury",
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
                        ]}
                        previousTitle="Previous"
                        nextTitle="Next"
                        selectedDayColor={"#F65D55"}
                        selectedDayTextColor={colors.BLACK}
                        scaleFactor={375}
                        textStyle={{
                            fontFamily: "Cochin",
                            color: "#000000",
                        }}
                        previousComponent={null}
                        dayShape={"circle"}
                        onDateChange={onDateChanges}
                        yearTitleStyle={{ color: "transparent" }}
                        headerTitleFormat={"MMMM"}
                        dayLabelsWrapper={{
                            borderBottomWidth: 0,
                            backgroundColor: "transparent",

                            borderTopWidth: 0,
                            backgroundColor: "transparent",
                        }}
                    />
                </View>
                <View
                    style={{
                        justifyContent: "center",
                        flexDirection: "row",
                        width: "100%",
                        paddingVertical: verticalScale(10),
                    }}
                >
                    <TouchableOpacity
                        onPress={() => startDate()}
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
                        onPress={() => endDate()}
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
                    <Text style={styles.text2}>{"Reason of Cancellation"}</Text>
                </View>
                <TextInput
                    style={styles.input}
                    value={text}
                    onChangeText={setText}
                    multiline={true}
                    textAlignVertical={"top"}
                />

                <Pressable
                    onPress={getNotificationData}
                    style={styles.cancelButton}
                >
                    <Text style={styles.cancelButtonText}>{"Yes, Cancel"}</Text>
                </Pressable>
            </KeyboardAwareScrollView>
            {renderStartPicker()}

            {showPickerEnd ? (
                <DateTimePicker
                    minimumDate={moment(startTime, 'hh:mm A')}
                    mode="time"
                    value={
                        endTime == "End Time" ? new Date() : new Date(endTime)
                    }
                    onChange={onEndTimeChange}
                />
            ) : null}
            <Loader />
        </View>
    );
};

export default Reschedule;
