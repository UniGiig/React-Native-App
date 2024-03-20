import { Image, Text, StyleSheet, Pressable, View } from "react-native";
import TouchableOpacity from "./TouchableOpacity";
import {
    fontSize,
    moderateScale,
    verticalScale,
    wp,
} from "../constants/responsive";
import constants from "../constants/constants";

export default function Job({ data, navigation, userId, isClient }) {
    function navigateChat() {
        const opposingId = isClient ? data.userId : data.client_id
                navigation.navigate("Chat", {
            gigId: data.gigId,
            userId: opposingId,
            profilePicture:
                data[opposingId].profilePicture,
            name: data[opposingId].name,
            theadID: data.theadId,
            title: data.title,
            fcmToken: data[opposingId]?.pushNotificationKey,
        });
    }

    function viewProfile() {
        isClient && navigation.navigate(
            "View Profile",
            {userId: data.userId}
        );
    }

    return (
        <Pressable style={styles.container} onPress={navigateChat}>
            <View style={styles.innerContainer}>
                <View style={{ flexDirection: "row" }}>
                    <Image
                        source={
                            data?.[isClient ? data.userId : data.client_id]
                                ?.profilePicture
                                ? {
                                      uri: data[
                                          isClient
                                              ? data.userId
                                              : data.client_id
                                      ].profilePicture,
                                  }
                                : constants.defaultProfilePic
                        }
                        style={styles.profileImage}
                    />

                    <View style={{ paddingLeft: "10%", flexShrink: 1 }}>
                        <Text numberOfLines={2} style={styles.nameText}>
                            {data[isClient ? data.userId : data.client_id].name}
                        </Text>

                        <View
                            onPress={() =>
                                navigation.navigate("View Job", data.gigId)
                            }
                            style={{ alignSelf: "flex-start" }}
                        >
                            <Text style={styles.titleText}>{data.title}</Text>
                        </View>

                        <Text numberOfLines={2} style={styles.descriptionText}>
                            {data.lastMessage}
                        </Text>

                        {!isClient && (
                            <TouchableOpacity
                                style={styles.applyButton}
                                onPress={() => {
                                    navigation.navigate(
                                        "Apply Screen",
                                        data.gigId
                                    );
                                }}
                            >
                                <Text style={styles.applyText}>Apply</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
                {!data?.isRead ? <View style={styles.dotStyle} /> : <View />}
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        width: wp(85),
        alignSelf: "stretch",
        borderRadius: 10,
        backgroundColor: "#FFF",
        marginVertical: verticalScale(10),
        padding: moderateScale(3),
    },
    innerContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: "3%",
        paddingVertical: verticalScale(13),
    },
    dotStyle: {
        height: 10,
        width: 10,
        backgroundColor: "red",
        borderRadius: 100,
    },
    profileImage: {
        width: moderateScale(56.624),
        height: moderateScale(56.624),
        borderRadius: moderateScale(56.624) / 2,
    },
    nameText: {
        color: "#000",
        fontFamily: "Poppins",
        fontSize: fontSize(14),
        fontStyle: "normal",
        fontWeight: "700",
    },
    durationText: {
        color: "#ADAFBB",
        textAlign: "right",
        fontFamily: "Sk-Modernist",
        fontSize: 12,
        fontStyle: "normal",
        fontWeight: "700",
        marginLeft: "70%",
    },
    titleText: {
        color: "rgba(0,0,0,0.81)",
        fontFamily: "Poppins",
        fontSize: 12,
        fontWeight: "700",
        marginBottom: verticalScale(10),
        marginRight: moderateScale(10),
    },
    descriptionText: {
        color: "#000",
        fontFamily: "Poppins",
        fontSize: 11,
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: 16.5,
    },
    applyButton: {
        marginVertical: verticalScale(10),
        marginRight: "1%",
        width: moderateScale(63),
        height: verticalScale(28),
        backgroundColor: "#474747",
        borderRadius: 6,
        overflow: "hidden",
    },
    applyText: {
        color: "#FFF",
        textAlign: "center",
        lineHeight: 28,
        fontSize: 14,
        fontFamily: "PoppinsBold",
    },
});
