import React from "react";
import {
    View,
    Text,
    ScrollView,
    Image,
    Pressable,
    Alert,
    StyleSheet,
} from "react-native";

import { useDispatch, useSelector } from "react-redux";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { endpoints } from "../../../api_services/endpoints";
import { apiPostRequest } from "../../../redux/reducers/otpDataReducer";
import { foundGig } from "../../../redux/reducers/authReducer";
import { subtractDateAndFormat } from "../../../utils/date";
import constants from "../../../constants/constants";
import {
    fontSize,
    moderateScale,
    verticalScale,
} from "../../../constants/responsive";

export default function ReviewPostScreen({ navigation, route }) {
    const postData = useSelector(state => state.postScreen);
    const token = useSelector(state => state.auth.token);
    const reduxProfilePic = useSelector(
        state => state.auth.profileInfo?.profilePicture
    );
    const image = reduxProfilePic
        ? { uri: reduxProfilePic }
        : constants.defaultProfilePic;
    const dispatch = useDispatch();

    console.log(image);

    return (
        <ScrollView>
            <View style={styles.container}>
                <Image style={styles.profileImage} source={image} />
                <Text style={styles.titleText}>{postData.title}</Text>
                <Text style={styles.descriptionText}>
                    {postData.description}
                </Text>

                <View
                    style={{
                        alignSelf: "flex-start",
                        justifyContent: "space-between",
                    }}
                >
                    <View style={styles.priceContainer}>
                        <Text style={styles.priceText}>
                            ${postData.price}/hr{" "}
                            <Text style={styles.negotiableText}>
                                {postData.priceNegotiable && "     Negotiable"}
                            </Text>
                        </Text>
                    </View>

                    <Text style={styles.durationText}>
                        Duration:{" "}
                        {subtractDateAndFormat(
                            new Date(postData.endDate),
                            new Date(postData.startDate)
                        )}
                    </Text>
                    <Text style={styles.calendarIcon}>
                        <AntDesign
                            name="calendar"
                            size={moderateScale(20)}
                            color="black"
                        />{" "}
                        {new Date(postData.startDate).toLocaleDateString(
                            undefined,
                            {
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            }
                        )}
                    </Text>
                    <Text style={styles.clockIcon}>
                        <AntDesign
                            name="clockcircleo"
                            size={moderateScale(20)}
                            color="black"
                        />{" "}
                        {new Date(postData.startDate).toLocaleTimeString(
                            undefined,
                            { hour: "numeric", minute: "2-digit" }
                        )}
                    </Text>
                    {postData.showAddress && (
                        <Text style={styles.addressText}>
                            <Entypo name="map" size={20} color="black" />{" "}
                            {postData.address}
                        </Text>
                    )}

                    <Pressable
                        style={styles.postButton}
                        onPress={() => {
                            dispatch(
                                apiPostRequest({
                                    endPoint: endpoints.postGig,
                                    data: {
                                        title: postData.title,
                                        description: postData.description,
                                        category: postData.category,
                                        address: postData.address,
                                        price: postData.price,
                                        isPriceNegotiable:
                                            postData.priceNegotiable,
                                        isShowMobileNo: postData.showNumber,
                                        isShowLocation: postData.showAddress,
                                        dateTime: postData.startDate,
                                        endDateTime: postData.endDate,
                                        isDateTimeFlexible:
                                            postData.dateTimeFlexible,
                                    },
                                    token: token,
                                    action: foundGig(),
                                    success: () => {
                                        navigation.navigate("Home Stack", {
                                            screen: "Client Home Screen",
                                        });
                                        Alert.alert(
                                            "Your gig is successfully posted"
                                        );
                                    },
                                    failure: Alert.alert,
                                })
                            );
                        }}
                    >
                        <Text style={styles.buttonText}>Post</Text>
                    </Pressable>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: verticalScale(10),
        paddingHorizontal: moderateScale(20),
    },
    profileImage: {
        alignSelf: "center",
        marginTop: verticalScale(10),
        borderRadius: moderateScale(138) / 2,
        width: moderateScale(138),
        height: moderateScale(138),
    },
    titleText: {
        fontSize: fontSize(15),
        fontWeight: "bold",
        marginTop: verticalScale(20),
    },
    descriptionText: {
        marginTop: verticalScale(20),
        fontSize: moderateScale(13),
    },
    priceContainer: {
        flexDirection: "row",
        paddingTop: "1%",
        paddingBottom: "3%",
    },
    priceText: {
        marginTop: verticalScale(10),
        fontSize: fontSize(18),
        fontWeight: "700",
        letterSpacing: 0.16,
        color: "rgba(242,101,72,1)",
    },
    negotiableText: {
        fontSize: fontSize(16),
        fontWeight: "semibold",
    },
    durationText: {
        fontSize: fontSize(16),
        paddingBottom: "3%",
    },
    calendarIcon: {
        fontSize: fontSize(19),
        // paddingBottom: '3%',
        marginBottom: verticalScale(15),
    },
    clockIcon: {
        fontSize: fontSize(16),
        paddingBottom: "3%",
    },
    addressText: {
        fontSize: fontSize(16),
        paddingBottom: "2%",
    },
    postButton: {
        paddingVertical: 10,
        width: 300,
        height: 50,
        backgroundColor: "#F26647",
        alignSelf: "center",
        alignItems: "center",
        borderRadius: 11,
        marginTop: 15,
    },
    buttonText: {
        fontSize: 25,
        alignItems: "center",
        color: "white",
    },
});
