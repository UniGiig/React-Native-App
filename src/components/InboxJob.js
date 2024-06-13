import { Image, Text, StyleSheet, Pressable, View } from "react-native";
import TouchableOpacity from "./TouchableOpacity";
import {
    fontSize,
    moderateScale,
    verticalScale,
    wp,
} from "../constants/responsive";
import constants from "../constants/constants";
import { useDispatch, useSelector } from "react-redux";

export default function Job({ data, navigation, userId, isClient, isChat }) {
    const { studentActiveGigs } = useSelector(state => state.studentData);
    let checkIdForCount = isClient ? data.client_id : data.userId;

    let unReadCount = data[checkIdForCount]?.unread
        ? data[checkIdForCount]?.unread
        : 0;

    let isThisThreadRead = unReadCount > 0;

    function navigateChat() {
        const opposingId = isClient ? data.userId : data.client_id;
        const gig = studentActiveGigs.find(item => item?._id === data.gigId);
        navigation.navigate("Chat", {
            gig,
            gigId: data.gigId,
            userId: opposingId,
            profilePicture: data[opposingId].profilePicture,
            name: data[opposingId].name,
            theadID: data.theadId,
            title: data.title,
            fcmToken: data[opposingId]?.pushNotificationKey,
        });
    }

    function viewProfile() {
        isClient &&
            navigation.navigate("View Profile", { userId: data.userId });
    }

    const profilePicture =
        data?.[isClient ? data.userId : data.client_id]?.profilePicture;

    const isValidUrl = () => {
        var urlPattern = new RegExp(
            "^(https?:\\/\\/)?" +
                "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" +
                "((\\d{1,3}\\.){3}\\d{1,3}))" +
                "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" +
                "(\\?[;&a-z\\d%_.~+=-]*)?" +
                "(\\#[-a-z\\d_]*)?$",
            "i"
        );
        return urlPattern.test(profilePicture);
    };

    return (
        <Pressable
            style={
                !isThisThreadRead ? styles.container : styles.unReadcontainer
            }
            onPress={navigateChat}
        >
            <Image
                source={
                    isValidUrl()
                        ? {
                              uri: profilePicture,
                          }
                        : constants.defaultProfilePic
                }
                style={styles.profileImage}
            />

            <View style={{ paddingLeft: "2%", flex: 1 }}>
                <View
                    style={{
                        flex: 1,
                        flexDirection: "row",
                        justifyContent: "space-between",
                    }}
                >
                    <View
                        style={{ flexDirection: "column", paddingRight: "5%" }}
                    >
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
                    </View>

                    <View
                        style={{
                            justifyContent: "center",
                            position: "absolute",
                            right: 5,
                            top: 20,
                        }}
                    >
                        {unReadCount > 0 && (
                            <View
                                style={{
                                    backgroundColor: "red",
                                    borderRadius: 30,
                                    height: 30,
                                    width: 30,
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}
                            >
                                <Text style={{ color: "white" }}>
                                    {unReadCount > 100 ? `99+` : unReadCount}
                                </Text>
                            </View>
                        )}
                    </View>
                </View>

                {!isClient && !isChat && (
                    <TouchableOpacity
                        style={styles.applyButton}
                        onPress={() => {
                            navigation.navigate("Apply Screen", data.gigId);
                        }}
                    >
                        <Text style={styles.applyText}>Apply</Text>
                    </TouchableOpacity>
                )}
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
        flexDirection: "row",
        marginVertical: verticalScale(10),
        paddingBottom: verticalScale(10),
        padding: moderateScale(3),
    },
    unReadcontainer: {
        shadowColor: "#d2d2d2",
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
        backgroundColor: "#d2d2d2",
        flexDirection: "row",
        marginVertical: verticalScale(10),
        paddingBottom: verticalScale(10),
        padding: moderateScale(3),
    },
    profileImage: {
        alignSelf: "flex-start",
        marginTop: verticalScale(13),
        marginLeft: "3%",
        width: moderateScale(56.624),
        height: moderateScale(56.624),
        borderRadius: moderateScale(56.624) / 2,
    },
    nameText: {
        color: "#000",
        fontFamily: "PoppinsBold",
        fontSize: 14,
        marginTop: verticalScale(10),
    },
    titleText: {
        color: "rgba(0,0,0,0.81)",
        fontFamily: "PoppinsBold",
        fontSize: 12,
        marginBottom: verticalScale(10),
        marginRight: moderateScale(10),
    },
    descriptionText: {
        color: "#000",
        fontFamily: "Poppins",
        fontSize: 10,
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
