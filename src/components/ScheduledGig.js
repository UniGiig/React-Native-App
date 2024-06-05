import { useState } from "react";
import {
    Alert,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useDispatch } from "react-redux";
import Svg, { Path, G, Defs, ClipPath } from "react-native-svg";
import { Image } from "expo-image";
import moment from "moment";
import { Entypo } from "@expo/vector-icons";
import { Menu, MenuItem, MenuDivider } from "react-native-material-menu";
import { subtractDateAndFormat } from "../utils/date";
import {
    capitalizeFirstLetter,
    chat,
    createChatThreadIfNessacaryThunk,
} from "../utils/handleSetup";
import { colors } from "../constants/colors";
import constants from "../constants/constants";
import AddressView from "./AddressView";
import { updateScheduledGigs } from "../redux/reducers/clientDataReducer";
import { makeCompleteGigRequest } from "../redux/action/rescheduleAction";

export default ScheduledGig = ({ data, navigation }) => {
    const dispatch = useDispatch();
    const showAddress1 = data?.isShowLocation && data?.address?.length > 0;
    const showDate1 = !data?.isDateTimeFlexible;

    const [isShowMenu, setShowMenu] = useState(false);

    const onMarkComplete = () => {
        Alert.alert("Do you want to mark this gig as completed?", "", [
            { text: "Yes, Completed", onPress: onComplete, style: "default" },
            { text: "Cancel", onPress: () => {}, style: "cancel" },
        ]);
    };

    const onComplete = () => {
        let params = {
            Id: data._id,
        };
        dispatch(
            makeCompleteGigRequest(params, res => {
                dispatch(updateScheduledGigs);
                navigation.navigate("Rate Screen", {
                    gigId: data._id,
                    student: data.students,
                });
            })
        );
    };

    return (
        <View style={styles.container}>
            <Pressable
                onPress={e => {
                    navigation.navigate("ViewGigClient", {
                        gigId: data._id,
                        gigData: data,
                    });
                }}
                style={styles.headerContainer}
            >
                <View style={styles.subHeader}>
                    <View style={{ width: "70%" }}>
                        <View>
                            <Text numberOfLines={2} style={styles.titleTxt}>
                                {data.title}
                            </Text>
                        </View>

                        <View style={{ flexDirection: "row" }}>
                            <Text style={styles.durationTxt}>
                                ${data.price}/hr
                            </Text>

                            {/* {data?.recurringType === "onetime" &&
                            !data?.isDateTimeFlexible ? (
                                <Text style={styles.timeTxt}>
                                    {"  "}|{" "}
                                    {subtractDateAndFormat(
                                        new Date(data.endDateTime),
                                        new Date(data.dateTime)
                                    )}
                                </Text>
                            ) : null} */}
                        </View>
                    </View>
                    <Pressable
                        style={styles.profileContainer}
                        onPress={e => {
                            navigation.navigate("Profile Screen", {
                                userId: data.students?._id,
                            });
                        }}
                    >
                        <Image
                            source={
                                data.students?.profilePicture
                                    ? { uri: data.students?.profilePicture }
                                    : constants.defaultProfilePic
                            }
                            style={styles.profilePicture}
                        />
                        <Text style={styles.firstNameTxt}>
                            {data.students?.firstName}
                        </Text>

                        {data.status === "unlist" ? (
                            <Text
                                style={{
                                    marginTop: 10,
                                    color: colors.PRIMARY_COLOR,
                                    fontFamily: "PoppinsSemiBold",
                                }}
                            >
                                Unlisted
                            </Text>
                        ) : null}
                    </Pressable>
                </View>
                {
                    data?.status === "rescheduled" ?
                    <Text
                            style={[
                                { fontFamily: "PoppinsSemiBold", fontSize: 13 },
                                data?.status === "rescheduled"
                                    ? { color: colors.SECONDORY_COLOR }
                                    : null,
                            ]}
                        >
                            {data?.status === "rescheduled" ? "Rescheduled" : ""}
                        </Text>: null
                }
                {data?.recurringType ? (
                    <View style={styles.middle_item_group}>
                        <Entypo name="cycle" size={17} color="black" />

                        <Text style={styles.recurringTxt}>
                            {capitalizeFirstLetter(data.recurringType)}
                        </Text>
                    </View>
                ) : undefined}
                {showDate1 ? (
                    <View style={styles.endDateTime}>
                        <Svg
                            width={17}
                            height={17}
                            viewBox="0 0 17 17"
                            fill="none"
                        >
                            <Path
                                d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                                fill="#000"
                            />
                        </Svg>

                        <Text style={styles.endTimeTxt}>
                            {moment(data.endDateTime).format("L")}
                        </Text>
                    </View>
                ) : undefined}

                {showDate1 ? (
                    <View style={styles.endDateTime}>
                        <Svg
                            width={19}
                            height={19}
                            viewBox="0 0 19 19"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <Path
                                d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
                                fill="#000"
                            />
                        </Svg>

                        <Text style={styles.endTimeTxt}>
                            {moment(data.dateTime).format("h:mm: a")}
                        </Text>
                    </View>
                ) : undefined}

                {showAddress1 ? <AddressView address={data.address} /> : null}
            </Pressable>
            <View style={styles.footer}>
                <Pressable
                    onPress={e => {
                        dispatch(
                            createChatThreadIfNessacaryThunk(
                                data._id,
                                data,
                                data.title,
                                // TODO: This has not been implemented -- also fix in past
                                data.students?._id,
                                {
                                    name:
                                        data.students?.firstName +
                                        " " +
                                        data.students?.lastName,
                                    profilePicture:
                                        data.students?.profilePicture,
                                    pushNotificationKey:
                                        data?.students?.pushNotificationKey,
                                }
                            )
                        );
                        (c => navigation.navigate(c.route, c.data))(
                            chat(
                                data._id,
                                data,
                                data.students?._id,
                                data.title,
                                data.students?.firstName,
                                false,
                                data?.students?.pushNotificationKey
                            )
                        );
                    }}
                    style={styles.bottom_item_group}
                >
                    <Svg width={30} height={32} viewBox="0 0 34 34" fill="none">
                        <G
                            clipPath="url(#clip0_194_1040)"
                            fill="#fff"
                            translateX={4.4}
                            translateY={4.2}
                        >
                            <Path d="M 5.487 19.22 l 3.039 -1.014 l 0.532 0.266 c 1.222 0.61 2.58 0.934 4.005 0.934 c 4.758 0 8.624 -3.746 8.624 -7.906 s -3.866 -7.906 -8.625 -7.906 c -4.758 0 -8.624 3.746 -8.624 7.906 c 0 1.553 0.56 3.128 2.087 5.122 l -1.04 2.596 M 4.47 21.073 a 0.719 0.719 0 0 1 -0.896 -0.949 l 1.311 -3.277 C 3.69 15.28 3 13.405 3 11.5 c 0 -4.764 4.313 -9.344 10.063 -9.344 c 5.75 0 10.062 4.58 10.062 9.344 c 0 4.764 -4.313 9.344 -10.063 9.344 a 10.356 10.356 0 0 1 -4.647 -1.087 l -3.944 1.315" />
                            <Path d="M12.463 12.65a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm4.312 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm-8.625 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3z" />
                        </G>
                    </Svg>
                    <Text style={styles.footerBtnTxt}>Chat</Text>
                </Pressable>

                <Pressable
                    style={styles.bottom_item_group}
                    onPress={onMarkComplete}
                >
                    <Svg
                        width={18}
                        height={18}
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <Path
                            d="M10.5 0C5 0 0.5 4.5 0.5 10C0.5 15.5 5 20 10.5 20C16 20 20.5 15.5 20.5 10C20.5 4.5 16 0 10.5 0ZM10.5 18C6.09 18 2.5 14.41 2.5 10C2.5 5.59 6.09 2 10.5 2C14.91 2 18.5 5.59 18.5 10C18.5 14.41 14.91 18 10.5 18ZM15.09 5.58L8.5 12.17L5.91 9.59L4.5 11L8.5 15L16.5 7L15.09 5.58Z"
                            fill="#fff"
                        />
                    </Svg>

                    <Text style={styles.footerBtnTxt}>Mark It Complete</Text>
                </Pressable>
                <Menu
                    visible={isShowMenu}
                    anchor={
                        <Pressable
                            onPress={e => {
                                setShowMenu(true);
                            }}
                            style={{
                                padding: 10,
                            }}
                        >
                            <Svg
                                width="4"
                                height="18"
                                viewBox="0 0 4 18"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <Path
                                    d="M2.00004 4.41667C1.51381 4.41667 1.04749 4.22351 0.703678 3.8797C0.359862 3.53588 0.166707 3.06956 0.166707 2.58333C0.166707 2.0971 0.359862 1.63079 0.703679 1.28697C1.0475 0.943154 1.51381 0.75 2.00004 0.75C2.48627 0.75 2.95259 0.943154 3.2964 1.28697C3.64022 1.63079 3.83337 2.0971 3.83337 2.58333C3.83337 3.06956 3.64022 3.53588 3.2964 3.8797C2.95259 4.22351 2.48627 4.41667 2.00004 4.41667ZM2.00004 10.8333C1.51381 10.8333 1.04749 10.6402 0.703678 10.2964C0.359861 9.95255 0.166707 9.48623 0.166707 9C0.166707 8.51377 0.359862 8.04745 0.703678 7.70364C1.04749 7.35982 1.51381 7.16667 2.00004 7.16667C2.48627 7.16667 2.95259 7.35982 3.2964 7.70364C3.64022 8.04745 3.83337 8.51377 3.83337 9C3.83337 9.48623 3.64022 9.95255 3.2964 10.2964C2.95259 10.6402 2.48627 10.8333 2.00004 10.8333ZM2.00004 17.25C1.51381 17.25 1.04749 17.0568 0.703678 16.713C0.359861 16.3692 0.166707 15.9029 0.166707 15.4167C0.166707 14.9304 0.359861 14.4641 0.703678 14.1203C1.04749 13.7765 1.51381 13.5833 2.00004 13.5833C2.48627 13.5833 2.95259 13.7765 3.2964 14.1203C3.64022 14.4641 3.83337 14.9304 3.83337 15.4167C3.83337 15.9029 3.64022 16.3692 3.2964 16.713C2.95259 17.0568 2.48627 17.25 2.00004 17.25Z"
                                    fill="white"
                                />
                            </Svg>
                        </Pressable>
                    }
                    onRequestClose={() => {
                        setShowMenu(false);
                    }}
                    style={
                        data?.isDateTimeFlexible === false &&
                        data?.recurringType === "onetime"
                            ? { height: 86, borderRadius: 10 }
                            : {
                                  height: 43,
                                  borderRadius: 10,
                              }
                    }
                >
                    {data?.isDateTimeFlexible === false &&
                    data?.recurringType === "onetime" ? (
                        <MenuItem
                            onPress={() => {
                                setShowMenu(false);
                                navigation.navigate("Reschedule", {
                                    item: data,
                                });
                            }}
                            style={{
                                alignItems: "center",
                            }}
                        >
                            <View style={styles.menu}>
                                <Svg
                                    width={15}
                                    height={15}
                                    viewBox="0 0 19 20"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <Path
                                        d="M4.75 5H14.75V8L18.75 4L14.75 0V3H2.75V9H4.75V5ZM14.75 15H4.75V12L0.75 16L4.75 20V17H16.75V11H14.75V15Z"
                                        fill="black"
                                    />
                                </Svg>
                                <Text
                                    style={{
                                        paddingLeft: 6,
                                    }}
                                >
                                    Reschedule
                                </Text>
                            </View>
                        </MenuItem>
                    ) : null}
                    <MenuItem
                        style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                        onPress={() => {
                            setShowMenu(false);
                            navigation.navigate("Cancel", {
                                _id: data.students?.applicationId,
                            });
                        }}
                    >
                        <View style={styles.menu}>
                            <Svg
                                width={15}
                                height={15}
                                viewBox="0 0 20 20"
                                fill="none"
                            >
                                <G clipPath="url(#clip0_87_627)">
                                    <Path
                                        d="M10 0a10 10 0 100 20 10 10 0 000-20zM2 10a8 8 0 011.69-4.9L14.9 16.31A8 8 0 012 10zm14.31 4.9L5.1 3.69A8 8 0 0116.31 14.9z"
                                        fill="black"
                                    />
                                </G>
                                <Defs>
                                    <ClipPath id="clip0_87_627">
                                        <Path fill="black" d="M0 0H20V20H0z" />
                                    </ClipPath>
                                </Defs>
                            </Svg>
                            <Text
                                style={{
                                    paddingLeft: 6,
                                }}
                            >
                                Cancel
                            </Text>
                        </View>
                    </MenuItem>
                </Menu>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 0,
                },
                shadowOpacity: 0.15,
                shadowRadius: 5,
            },
            android: {
                elevation: 5,
            },
        }),
        width: "85%",
        borderRadius: 10,
        backgroundColor: colors.BACKGROUND,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        marginTop: 10,
    },
    headerContainer: {
        width: "100%",
        padding: 10,
    },
    subHeader: {
        flexDirection: "row",
        width: "100%",
        borderRadius: 1,
        justifyContent: "space-between",
        alignSelf: "flex-start",
    },
    titleTxt: {
        color: "rgba(0,0,0,0.81)",
        fontFamily: "PoppinsSemiBold",
        fontSize: 15,
        lineHeight: 24,
        letterSpacing: -0.09,
    },
    durationTxt: {
        fontFamily: "PoppinsBold",
        fontSize: 15,
        lineHeight: 34,
        letterSpacing: 0.16,
        color: "rgba(238, 65, 49, 1)",
    },
    middle_item_group: {
        flexDirection: "row",
        alignSelf: "flex-start",
        alignItems: "center",
        justifyContent: "space-between",
    },
    recurringTxt: {
        color: "#263238",
        fontFamily: "Poppins",
        fontSize: 13,
        lineHeight: 34,
        letterSpacing: 0.13,
        paddingLeft: 10,
    },
    timeTxt: {
        color: "#263238",
        fontFamily: "Poppins",
        fontSize: 15,
        lineHeight: 34,
        letterSpacing: 0.15,
        paddingLeft: "2%",
    },
    footer: {
        width: "100%",
        paddingVertical: 10,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        backgroundColor: colors.SECONDORY_COLOR,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 10,
    },
    bottom_item_group: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    profileContainer: {
        width: "30%",
        alignItems: "center",
        position: "relative",
    },
    profilePicture: {
        width: 58,
        height: 58,
        borderRadius: 58 / 2,
    },
    firstNameTxt: {
        color: "#000",
        fontFamily: "PoppinsSemiBold",
        fontSize: 13,
        lineHeight: 20,
        letterSpacing: -0.078,
        textAlign: "center",
        marginTop: 6,
    },
    endDateTime: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
    },
    endTimeTxt: {
        color: "#263238",
        fontFamily: "Poppins",
        fontSize: 13,
        lineHeight: 34,
        letterSpacing: 0.13,
        paddingLeft: 10,
    },
    footerBtnTxt: {
        color: colors.BACKGROUND,
        fontFamily: "Poppins",
        fontSize: 13,
        fontStyle: "normal",

        letterSpacing: 0.15,
        marginLeft: 7,
    },
    menu: {
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: 8,
    },
});
