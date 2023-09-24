import React, { useCallback, useEffect, useState } from "react";
import {
    View,
    Image,
    Text,
    FlatList,
    TextInput,
    Pressable,
} from "react-native";
import { useDispatch } from "react-redux";
import { TouchableOpacity } from "../../../../components/TouchableOpacity";
import {
    fontSize,
    moderateScale,
    verticalScale,
} from "../../../../constants/responsive";
import styles from "./styles";
import useSelect from "./selector";
import Loader from "../../../../components/loader";

import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { makeRescheduleAPIRequest } from "../../../../redux/action/rescheduleAction";
import Toast from "react-native-root-toast";

const Reschedule = props => {
    const { notificationList, loader } = useSelect();
    const { item } = props.route.params;

    const [isRefresh, setRefresh] = useState(false);
    const dispatch = useDispatch();
    const [text, setText] = useState("");

    function getNotificationData() {
        if (text) {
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
                <Text style={styles.textStyle}>{"Request Cancelation"}</Text>
                <View style={styles.backButtonContainer2} />
            </View>
        );
    });

    return (
        <View style={{ flex: 1 }}>
            {renderHeader()}
            <KeyboardAwareScrollView
                style={styles.container2}
                contentContainerStyle={{ alignItems: "center" }}
            >
                <Text style={styles.text1}>
                    {"Are you sure want to cancel the gig ?"}
                </Text>

                <View style={styles.row}>
                    <Image
                        style={styles.icon}
                        source={require("../../../../../assets/_ic_back.png")}
                    />
                    <Text style={styles.text2}>{"Reason of Cancellation"}</Text>
                </View>
                <TextInput
                    style={styles.inut}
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
                <Pressable onPress={goBack} style={styles.noCancelButton}>
                    <Text style={styles.noCancelButtonText}>
                        {"No, Don't Cancel"}
                    </Text>
                </Pressable>
            </KeyboardAwareScrollView>

            <Loader />
        </View>
    );
};

export default Reschedule;
