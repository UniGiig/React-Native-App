import { useState, useEffect } from "react";
import { Text, View, Pressable, Image, ScrollView, Alert } from "react-native";
import apis, { boringApiPostRequest } from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { useSelector } from "react-redux";
import { subtractDateAndFormat } from "../../utils/date";
import constants from "../../constants/constants";
import { fontSize, moderateScale, verticalScale } from "../../constants/responsive";
import { AntDesign, Entypo } from "@expo/vector-icons";

export default function ApplyScreen({ navigation, route: { params: data } }) {
    const item = useSelector(state => state.studentData.items[data]) || {};
    const token = useSelector(state => state.auth.token);
    const profileInfo = useSelector(state => state.auth.profileInfo);
    // const image = (item?.userData?.profilePicture || item?.userId?.profilePicture) ? { uri: item.userData?.profilePicture || item.userId?.profilePicture } : constants.defaultProfilePic
    const image = profileInfo?.profilePicture
        ? { uri: profileInfo.profilePicture }
        : constants.defaultProfilePic;

    return (
        <ScrollView>
            <View style={{ marginHorizontal: 20 }}>
                <View style={{ justifyContent: "center" }}>
                    <Image
                        style={{
                            alignSelf: "center",
                            width: 93,
                            height: 93,
                            marginTop: 100,
                        }}
                        source={require("../../../assets/teenyicons_tick-circle-solid.png")}
                    />
                    <Image
                        style={{
                            position: "relative",
                            alignSelf: "center",
                            bottom: 150,
                            right: -10,
                        }}
                        source={require("../../../assets/groupdots.png")}
                    />
                </View>

                <Text
                    style={{
                        textAlign: "center",
                        color: "rgba(0, 0, 0, 0.75)",
                        fontSize: 21,
                        fontWeight: "600",
                        lineHeight: 31,
                        marginTop: -80,
                        marginBottom: 20,
                    }}
                >
                    Review and Apply
                </Text>
                <View
                    style={{
                        marginHorizontal: 25,
                        paddingTop: "4%",
                        width: "85%",
                        borderRadius: 10,
                        justifyContent: "center",
                        backgroundColor: "rgb(235,235,235)",
                        borderShadow: 10,
                    }}
                >
                    <View
                        style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            width: "100%",
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 15,
                                marginLeft: 10,
                                fontWeight: "600",
                                lineHeight: 24,
                                paddingTop: 10,
                                width: "50%",
                            }}
                        >
                            {item?.title}
                        </Text>
                        <Image
                            style={{
                                width: 58,
                                height: 58,
                                padding: 10,
                                marginRight: "3%",
                            }}
                            source={image}
                        />
                    </View>
                    <View
                        style={{
                            flexDirection: "row",
                            marginHorizontal: 10,
                            marginTop: 20,
                            justifyContent: "space-between",
                        }}
                    >
                        <Text
                            style={{
                                color: "red",
                                fontSize: 16,
                                fontWeight: "700",
                            }}
                        >
                            ${item.price}/hr
                        </Text>
                        <Text>|</Text>
                        <Text style={{ fontSize: 16, fontWeight: "400" }}>
                            {subtractDateAndFormat(
                                new Date(item.endDateTime),
                                new Date(item.dateTime)
                            )}
                        </Text>
                        <View style={{alignItems: 'center' }}>
                            <Text style={{ fontSize: 16, fontWeight: "700" }}>
                                {profileInfo.firstName}
                            </Text>
                            <Text style={{ fontSize: 16, fontWeight: "700" }}>
                                {profileInfo.lastName}
                            </Text>
                        </View>
                    </View>

                    <View style={{
                        paddingLeft: moderateScale(10),
                        marginTop: verticalScale(10)
                    }}>
                        <Text style={styles.calendarIcon}>
                            <AntDesign
                                name="calendar"
                                size={moderateScale(15)}
                                color="black"
                            />{" "}
                            {new Date(item.dateTime).toLocaleDateString(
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
                                size={moderateScale(15)}
                                color="black"
                            />{" "}
                            {new Date(item.dateTime).toLocaleTimeString(
                                undefined,
                                { hour: "numeric", minute: "2-digit" }
                            )}
                        </Text>
                        <Text style={styles.addressText}>
                            <Entypo name="map" size={15} color="black" />{" "}
                            {item?.address}
                        </Text>
                    </View>
                </View>
                <Pressable
                    style={{
                        paddingTop: 15,
                        width: "85%",
                        backgroundColor: "#F26647",
                        alignSelf: "center",
                        alignItems: "center",
                        borderRadius: 11,
                        marginTop: "9%",
                        marginBottom: 25,
                        paddingBottom: "4%",
                    }}
                    onPress={() =>
                        boringApiPostRequest({
                            endPoint: endpoints.applyGig,
                            data: {
                                gigId: data,
                            },
                            token: token,
                            success: () => {
                                Alert.alert("Applied to Gig", "You have succesfully aplied to your gig!")
                                navigation.navigate("Home");
                            },
                            failure: e => {
                                Alert.alert("",e)
                                navigation.navigate("Home");
                            },
                        })
                    }
                >
                    <Text
                        style={{
                            fontSize: 23,
                            color: "#FFF",
                            fontWeight: "700",
                        }}
                    >
                        Submit
                    </Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = {
    calendarIcon: {
        fontSize: fontSize(13),
        paddingBottom: "3%",
    },
    clockIcon: {
        fontSize: fontSize(13),
        paddingBottom: "3%",
    },
    addressText: {
        fontSize: fontSize(13),
        paddingBottom: "2%",
    },
};
