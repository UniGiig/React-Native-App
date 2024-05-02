import {
    Alert,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { subtractDateAndFormat } from "../utils/date";
import useGlobalState from "../../StateContext";
import { Image } from "expo-image";
import { ClipPath, Defs, G, Path, Svg } from "react-native-svg";
import moment from "moment";
import {
    chat,
    createChatThreadIfNessacaryThunk,
    validateUserSetup,
} from "../utils/handleSetup";
import { colors } from "../constants/colors";
import constants from "../constants/constants";
import AddressView from "./AddressView";

export default GigsPast = ({ data, navigation }) => {
    const dispatch = useDispatch();
    const [_, setChatFunction] = useGlobalState();
    const authData = useSelector(state => state.auth);

    const onRelist = () => {};

    const onRate = () => {
        if (data?.hiredStudent?._id && !data?.review?._id) {
            navigation.navigate("Rate Screen", {
                gigId: data._id,
                student: data.hiredStudent,
            });
        } else {
            Alert.alert("You have already rated this gig work");
        }
    };

    const onChat = e => {
        dispatch(
            createChatThreadIfNessacaryThunk(
                data._id,
                data,
                data.title,
                data.hiredStudent?._id,
                {
                    name:
                        data.hiredStudent?.firstName +
                        " " +
                        data.hiredStudent?.lastName,
                    profilePicture: data.hiredStudent?.profilePicture,
                    pushNotificationKey:
                        data?.hiredStudent?.pushNotificationKey,
                }
            )
        );
        (c => navigation.navigate(c.route, c.data))(
            chat(
                data._id,
                data,
                data.hiredStudent?._id,
                data.title,
                data.hiredStudent?.firstName,
                false,
                data?.hiredStudent?.pushNotificationKey
            )
        );
    };

    return (
        <View style={styles.container}>
            <Pressable
                onPress={e => {
                    navigation.navigate("ViewGigClient", {
                        gigId: data?._id,
                        gigData: data,
                    });
                }}
                style={styles.main}
            >
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                    }}
                >
                    <View style={{ width: "70%" }}>
                        <View>
                            <Text
                                numberOfLines={2}
                                style={{
                                    color: "rgba(0,0,0,0.81)",
                                    fontFamily: "Poppins",
                                    fontSize: 15,
                                    fontStyle: "normal",
                                    fontWeight: 700,
                                    lineHeight: 24,
                                    letterSpacing: -0.09,
                                }}
                            >
                                {data.title}
                            </Text>
                        </View>

                        <View style={{ flexDirection: "row" }}>
                            <Text
                                style={{
                                    fontFamily: "Poppins",
                                    fontSize: 15,
                                    fontStyle: "normal",
                                    fontWeight: 700,
                                    lineHeight: 34,
                                    letterSpacing: 0.16,
                                    color: "rgba(238, 65, 49, 1)",
                                }}
                            >
                                ${data.price}/hr
                            </Text>

                            {/* <Text
                                style={{
                                    color: "#263238",
                                    fontFamily: "Poppins",
                                    fontSize: 15,
                                    fontStyle: "normal",
                                    fontWeight: 400,
                                    lineHeight: 34,
                                    letterSpacing: 0.15,
                                }}
                            >
                                {subtractDateAndFormat(
                                    new Date(data.endDateTime),
                                    new Date(data.dateTime)
                                )}
                            </Text> */}
                        </View>
                    </View>
                    <View
                        style={{
                            width: "30%",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        {data?.hiredStudent?._id ? (
                            <Pressable
                                style={{
                                    width: "100%",
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}
                                onPress={e => {
                                    navigation.navigate("Profile Screen", {
                                        userId: data?.hiredStudent?._id,
                                    });
                                }}
                            >
                                <Image
                                    source={
                                        data.hiredStudent?.profilePicture
                                            ? {
                                                  uri: data.hiredStudent
                                                      ?.profilePicture,
                                              }
                                            : constants.defaultProfilePic
                                    }
                                    style={{
                                        width: 58,
                                        height: 58,
                                        borderRadius: 100,
                                    }}
                                />
                                <Text
                                    style={{
                                        color: "#000",
                                        fontFamily: "Poppins",
                                        fontSize: 13,
                                        fontStyle: "normal",
                                        fontWeight: 700,
                                        lineHeight: 20,
                                        letterSpacing: -0.078,
                                        textAlign: "center",
                                    }}
                                >
                                    {data.hiredStudent?.firstName}
                                </Text>
                            </Pressable>
                        ) : null}

                        <Text
                            style={[
                                { fontWeight: "bold", fontSize: 13 },
                                data?.status === "unlist"
                                    ? { color: colors.PRIMARY_COLOR }
                                    : data?.status === "completed"
                                    ? { color: colors.GREEN }
                                    : { color: colors.SECONDORY_COLOR },
                            ]}
                        >
                            {data?.status === "unlist"
                                ? "Unlisted"
                                : data?.status === "completed"
                                ? "Completed"
                                : data?.status === "expired"
                                ? "Expired"
                                : ""}
                        </Text>
                    </View>
                </View>

                <View style={styles.mainData}>
                    <Svg
                        width={17}
                        height={17}
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <Path
                            d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                            fill="#000"
                        />
                    </Svg>

                    <Text style={styles.mainTxt}>
                        {moment(data.endDateTime).format("L")}
                    </Text>
                </View>

                <View style={styles.mainData}>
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

                    <Text style={styles.mainTxt}>
                        {moment(data.endDateTime).format("h:mm: a")}
                    </Text>
                </View>

                {data.address ? <AddressView address={data.address} /> : null}
            </Pressable>

            <View style={styles.footer}>
                {data?.hiredStudent?._id ? (
                    <Pressable onPress={onChat}>
                        <View style={styles.bottom_item_group}>
                            <Svg
                                width={28}
                                height={28}
                                viewBox="0 0 34 34"
                                fill="none"
                            >
                                <G
                                    clipPath="url(#clip0_194_1040)"
                                    fill="#fff"
                                    translateY={4.2}
                                >
                                    <Path d="M 5.487 19.22 l 3.039 -1.014 l 0.532 0.266 c 1.222 0.61 2.58 0.934 4.005 0.934 c 4.758 0 8.624 -3.746 8.624 -7.906 s -3.866 -7.906 -8.625 -7.906 c -4.758 0 -8.624 3.746 -8.624 7.906 c 0 1.553 0.56 3.128 2.087 5.122 l -1.04 2.596 M 4.47 21.073 a 0.719 0.719 0 0 1 -0.896 -0.949 l 1.311 -3.277 C 3.69 15.28 3 13.405 3 11.5 c 0 -4.764 4.313 -9.344 10.063 -9.344 c 5.75 0 10.062 4.58 10.062 9.344 c 0 4.764 -4.313 9.344 -10.063 9.344 a 10.356 10.356 0 0 1 -4.647 -1.087 l -3.944 1.315" />
                                    <Path d="M12.463 12.65a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm4.312 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm-8.625 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3z" />
                                </G>
                            </Svg>

                            <Text style={styles.footerTxt}>Chat</Text>
                        </View>
                    </Pressable>
                ) : null}

                {/* <Pressable style={styles.bottom_item_group} onPress={onRelist}>
                    <Svg
                        width={18}
                        height={18}
                        viewBox="0 0 19 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <Path
                            d="M4.75 5H14.75V8L18.75 4L14.75 0V3H2.75V9H4.75V5ZM14.75 15H4.75V12L0.75 16L4.75 20V17H16.75V11H14.75V15Z"
                            fill="#fff"
                        />
                    </Svg>

                    <Text style={[styles.footerTxt, { paddingLeft: 8 }]}>
                        Re-list
                    </Text>
                </Pressable> */}

                {data?.hiredStudent?._id ? (
                    <Pressable
                        style={styles.bottom_item_group}
                        onPress={onRate}
                    >
                        <Svg
                            width={20}
                            height={20}
                            viewBox="0 0 27 26"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <Path
                                d="M13.4999 18.52L8.64325 21.5467L9.922 15.84L5.63367 12L11.2912 11.5067L13.4999 6.12L15.7087 11.5067L21.3662 12L17.0778 15.84L18.3566 21.5467M26.4166 10.32L17.1295 9.50667L13.4999 0.666668L9.87034 9.50667L0.583252 10.32L7.62284 16.6267L5.51742 26L13.4999 21.0267L21.4824 26L19.3641 16.6267L26.4166 10.32Z"
                                fill="white"
                            />
                        </Svg>

                        <Text style={[styles.footerTxt, { paddingLeft: 8 }]}>
                            Rate
                        </Text>
                    </Pressable>
                ) : null}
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
                shadowOpacity: 0.14,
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
    main: {
        width: "100%",
        padding: 10,
    },
    footer: {
        width: "100%",
        // paddingVertical: 10,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        backgroundColor: "rgba(0,0,0,0.79)",
        marginTop: "2%",
        paddingHorizontal: 15,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
    },
    mainData: {
        flexDirection: "row",
        alignItems: "center",
    },
    mainTxt: {
        color: "#263238",
        fontFamily: "Poppins",
        fontSize: 13,
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: 34,
        letterSpacing: 0.13,
        paddingLeft: 10,
    },
    bottom_item_group: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 10,
    },
    footerTxt: {
        color: "#FFF",
        fontFamily: "Poppins",
        fontSize: 16,
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: 34,
        letterSpacing: 0.15,
    },
});
