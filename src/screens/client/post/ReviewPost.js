import React, { useState } from "react";
import {
    View,
    Text,
    ScrollView,
    Image,
    Pressable,
    Alert,
    StyleSheet,
    ActivityIndicator,
} from "react-native";

import Toast from "react-native-root-toast";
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
import { updateRequestGigs } from "../../../redux/reducers/clientDataReducer";
import { capitalizeFirstLetter } from "../../../utils/handleSetup";

export default function ReviewPostScreen({ navigation, route }) {
    const postData = useSelector(state => state.postScreen);
    const [loader, setLoader] = useState(false);
    const token = useSelector(state => state.auth.token);
    const reduxProfilePic = useSelector(
        state => state.auth.profileInfo?.profilePicture
    );
    const dispatch = useDispatch();
    const name = useSelector(
        state =>
            state.auth.profileInfo?.firstName +
            " " +
            state.auth.profileInfo?.lastName
    );

    const image = reduxProfilePic
        ? { uri: reduxProfilePic }
        : constants.defaultProfilePic;

    function onPostPress() {
        setLoader(true);
        dispatch(
            apiPostRequest({
                endPoint: endpoints.postGig,
                data: {
                    title: postData.title,
                    description: postData.description,
                    category: postData.category,
                    address: postData.address,
                    price: postData.price,
                    recurringType: postData.recurringType,
                    isPriceNegotiable: postData.priceNegotiable,
                    isShowMobileNo: postData.showNumber,
                    isShowLocation: postData.showAddress,
                    dateTime: postData.startDate,
                    endDateTime: postData.endDate,
                    isDateTimeFlexible: postData.dateTimeFlexible,
                    isVirtual: postData.isVirtual,
                    isInPerson: postData.isInPerson,
                },
                token: token,
                action: foundGig(),
                success: handleNavigation,
                failure: e => {
                    Alert.alert(e);
                    setLoader(false);
                },
            })
        );
    }

    function handleNavigation() {
        Toast.show("Your gig is successfully posted", {
            duration: Toast.durations.LONG,
        });
        dispatch(foundGig());
        dispatch(updateRequestGigs);
        setLoader(false);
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

    return (
        <ScrollView style={{ flex: 1 }}>
            <View style={styles.container}>
                <Image style={styles.profileImage} source={image} />
                <Text style={styles.nameText}>{name}</Text>
                <Text style={styles.titleText}>{postData.title}</Text>
                <Text style={styles.descriptionText}>
                    {postData.description}
                </Text>

                <View style={styles.priceContainer}>
                    <Text style={styles.priceText}>
                        ${postData.price}/hr{" "}
                        <Text style={styles.negotiableText}>
                            {postData.priceNegotiable && "     Negotiable"}
                        </Text>
                    </Text>
                </View>

                {postData?.recurringType === "onetime" &&
                !postData?.dateTimeFlexible ? (
                    <Text style={styles.durationText}>
                        Duration:{" "}
                        {subtractDateAndFormat(
                            new Date(postData.endDate),
                            new Date(postData.startDate)
                        )}
                    </Text>
                ) : null}
                {!postData.dateTimeFlexible ? (
                    <Text style={styles.calendarIcon}>
                        <AntDesign
                            name="calendar"
                            size={moderateScale(15)}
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
                ) : null}
                <Text style={styles.clockIcon}>
                    <Entypo
                        name="cycle"
                        size={moderateScale(15)}
                        color="black"
                    />{" "}
                    {capitalizeFirstLetter(postData?.recurringType)}
                </Text>
                {!postData.dateTimeFlexible ? (
                    <Text style={styles.clockIcon}>
                        <AntDesign
                            name="clockcircleo"
                            size={moderateScale(15)}
                            color="black"
                        />{" "}
                        {new Date(postData.startDate).toLocaleTimeString(
                            undefined,
                            { hour: "numeric", minute: "2-digit" }
                        )}
                    </Text>
                ) : null}
                {postData.showAddress && (
                    <Text style={styles.addressText}>
                        <Entypo name="map" size={15} color="black" />{" "}
                        {postData.address}
                    </Text>
                )}

                {postData.isVirtual && (
                    <Text style={styles.addressText}>
                        <Entypo name="browser" size={15} color="black" />{" "}
                        Virtual
                    </Text>
                )}

                {postData.isInPerson && (
                    <Text style={styles.addressText}>
                        <Entypo name="users" size={15} color="black" /> In
                        Person
                    </Text>
                )}

                <Pressable
                    disabled={loader}
                    style={styles.postButton}
                    onPress={onPostPress}
                >
                    {loader ? (
                        <ActivityIndicator
                            size={"small"}
                            color={"#FFF"}
                            style={{ alignSelf: "center" }}
                        />
                    ) : (
                        <Text style={styles.buttonText}>Post</Text>
                    )}
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: verticalScale(10),
        marginHorizontal: moderateScale(10),
    },
    profileImage: {
        alignSelf: "center",
        marginTop: verticalScale(10),
        borderRadius: moderateScale(138) / 2,
        width: moderateScale(138),
        height: moderateScale(138),
    },
    nameText: {
        fontFamily: "PoppinsBold",
        alignSelf: "center",
        marginTop: verticalScale(10),
        fontSize: fontSize(14),
    },
    titleText: {
        fontSize: fontSize(15),
        fontFamily: "PoppinsBold",
        marginTop: verticalScale(20),
    },
    descriptionText: {
        marginTop: verticalScale(10),
        fontSize: fontSize(13),
    },
    priceContainer: {
        flexDirection: "row",
        paddingTop: "1%",
        paddingBottom: "3%",
    },
    priceText: {
        marginTop: verticalScale(10),
        fontSize: fontSize(16),
        fontWeight: "700",
        letterSpacing: 0.16,
        color: "rgba(242,101,72,1)",
    },
    negotiableText: {
        fontSize: fontSize(16),
        fontWeight: "semibold",
        color: "black",
    },
    durationText: {
        fontSize: fontSize(16),
        paddingBottom: "3%",
    },
    calendarIcon: {
        fontSize: fontSize(16),
        paddingBottom: "3%",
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
        width: "98%",
        height: 50,
        backgroundColor: "#F26647",
        alignSelf: "center",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 11,
        marginTop: verticalScale(16),
    },
    buttonText: {
        fontSize: 22,
        alignSelf: "center",
        color: "white",
        fontWeight: "bold",
    },
});
