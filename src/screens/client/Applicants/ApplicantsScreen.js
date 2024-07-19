import { Text, View, FlatList, Pressable, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import Svg, {
    Path,
    G,
    Rect,
    Circle,
    Defs,
    Ellipse,
    LinearGradient,
    Stop,
} from "react-native-svg";
import apis, { boringApiPostRequest } from "../../../api_services/apis";
import { endpoints } from "../../../api_services/endpoints";
import { useDispatch, useSelector } from "react-redux";
import constants from "../../../constants/constants";
import { updateApplicantsForGigIfNecessary } from "../../../redux/reducers/clientDataReducer";
import {
    chat,
    createChatThreadIfNessacaryThunk,
} from "../../../utils/handleSetup";
import { Image } from "expo-image";
import { colors } from "../../../constants/colors";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function ApplicantsScreen({ navigation, route }) {
    const token = useSelector(state => state.auth.token);
    const gigId = route.params.gigId;
    const list = useSelector(state => state.clientData.applicants);
    const dispatch = useDispatch();
    const data =
        list[gigId]?.map(item => ({
            ...item,
            profilePicture: item?.profilePicture
                ? { uri: item.profilePicture }
                : constants.defaultProfilePic,
            gigId,
        })) ?? [];

    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            dispatch(updateApplicantsForGigIfNecessary(gigId));
        });
        return unsubscribe;
    }, [navigation]);

    return (
        <View style={{ flex: 1, backgroundColor: colors.BACKGROUND }}>
            <View style={{ width: "85%", alignSelf: "center" }}>
                <Text
                    style={{  
                        color: "#263238",
                        fontFamily: "Poppins",
                        fontSize: 18,
                        fontStyle: "normal",
                        fontWeight: 700,
                        lineHeight: 34,
                        letterSpacing: 0.18,
                        alignSelf: "center",
                    }}
                >
                    {route.params.gigTitle}
                </Text>
                <Text
                    style={{
                        color: "#E91B1B",
                        fontFamily: "Poppins",
                        fontSize: 16,
                        fontWeight: "bold",
                        lineHeight: 34,
                        letterSpacing: 0.16,
                        alignSelf: "center",
                        marginTop: "4%",
                    }}
                >
                    {data.length} student{data.length > 1 && "s"}{" "}
                    {data.length > 1 ? "are" : "is"} interested
                </Text>
            </View>
            <FlatList
                renderItem={({ item }) => (
                    <Job
                        item={item}
                        navigation={navigation}
                        token={token}
                        title={route.params.gigTitle}
                    />
                )}
                data={data}
            />
        </View>
    );
}

function Job({ item, navigation, token, title }) {
    const dispatch = useDispatch();

    const hireStudent = () => {
        navigation.navigate("Review Hire", {
            gigId: item.gigId,
            applicantId: item._id,
            whyHireMe: item.whyHireMe,
        });
    };
    return (
        <View
            style={{
                ...Platform.select({
                    ios: {
                        shadowColor: "#000",
                        shadowOpacity: 0.14,
                        shadowRadius: 5,
                    },
                    android: { elevation: 5 },
                }),
                width: "87%",
                borderRadius: 10,
                backgroundColor: "#FFF",
                justifyContent: "center",
                alignSelf: "center",
                marginTop: "5%",
            }}
        >
            <View style={styles.cardHeader}>
                <Pressable
                    onPress={() =>
                        navigation.navigate("Profile Screen", {
                            userId: item._id,
                        })
                    }
                    style={styles.ProfileContainer}
                >
                    <Image
                        style={{
                            alignSelf: "flex-start",
                            height: 58,
                            width: 58,
                            borderRadius: 34,
                        }}
                        source={item.profilePicture}
                    />

                    <Text style={styles.nameTxt}>
                        {item.firstName} {item.lastName}
                    </Text>
                </Pressable>
                {/* This onpress is over complex - it uses the chat function to create data to pass to navigation.navigate. It's using an IIFE to avoid repetition */}
                {item.status === "scheduled" ? (
                    <View style={styles.hiredContainer}>
                        <MaterialCommunityIcons
                            name="text-box-check-outline"
                            size={20}
                            color={colors.GREEN}
                        />
                        <Text style={styles.HiredTxt}>Hired</Text>
                    </View>
                ) : (
                    <Pressable
                        onPress={() => {
                            dispatch(
                                createChatThreadIfNessacaryThunk(
                                    item.gigId,
                                    item,
                                    title,
                                    item._id,
                                    {
                                        name:
                                            item.firstName +
                                            " " +
                                            item.lastName,
                                        profilePicture: item.profilePicture.uri,
                                        pushNotificationKey:
                                            item?.pushNotificationKey,
                                    }
                                )
                            );
                            (c => navigation.navigate(c.route, c.data))(
                                chat(
                                    item.gigId,
                                    item,
                                    item._id,
                                    title,
                                    `${item.firstName} ${item.lastName}`,
                                    false,
                                    item?.pushNotificationKey
                                )
                            );
                        }}
                        style={styles.chatContainer}
                    >
                        <Svg
                            width={28}
                            height={28}
                            viewBox="0 0 24 23"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            // style={{ marginLeft: "76.25%", marginTop: "-14.25%" }}
                            style={{ position: "relative" }}
                        >
                            <Path
                                d="M8 8.625h8m-8 3.833h6m4-8.625c.796 0 1.559.303 2.121.842.563.54.879 1.27.879 2.033v7.667c0 .762-.316 1.494-.879 2.033A3.068 3.068 0 0118 17.25h-5l-5 2.875V17.25H6a3.068 3.068 0 01-2.121-.842A2.816 2.816 0 013 14.375V6.708c0-.762.316-1.493.879-2.033A3.067 3.067 0 016 3.833h12z"
                                stroke="#000"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </Svg>
                    </Pressable>
                )}
            </View>

            <Text
                style={{
                    color: "#000",
                    fontFamily: "Poppins",
                    fontSize: 14,
                    fontStyle: "normal",
                    fontWeight: 700,
                    lineHeight: 24,
                    marginLeft: "5%",
                    letterSpacing: -0.084,
                    marginTop: "2%",
                }}
            >
                About me
            </Text>

            <View
                style={{
                    marginTop: "1.5%",
                    marginBottom: "4%",
                    marginLeft: "5%",
                    paddingRight: "5%",
                }}
            >
                <Text
                    style={{
                        color: "#000",
                        fontFamily: "Poppins",
                        fontSize: 12,
                        fontStyle: "normal",
                        fontWeight: 400,
                        lineHeight: 24,
                        letterSpacing: -0.072,
                    }}
                >
                    {item.aboutYourSelf}
                </Text>
            </View>
            
            <Text
                style={{
                    color: "#000",
                    fontFamily: "Poppins",
                    fontSize: 14,
                    fontStyle: "normal",
                    fontWeight: 700,
                    lineHeight: 24,
                    marginLeft: "5%",
                    letterSpacing: -0.084,
                    marginTop: "5%",
                }}
            >
                LinkedIn
            </Text>

            <View
                style={{
                    marginTop: "1.5%",
                    marginBottom: "4%",
                    marginLeft: "5%",
                    paddingRight: "5%",
                }}
            >
                <Text
                    style={{
                        color: "#000",
                        fontFamily: "Poppins",
                        fontSize: 12,
                        fontStyle: "normal",
                        fontWeight: 400,
                        lineHeight: 24,
                        letterSpacing: -0.072,
                    }}
                >
                    {item.linkedInURL}
                </Text>
            </View>
            

            <Text
                style={{
                    color: "#000",
                    fontFamily: "Poppins",
                    fontSize: 14,
                    fontStyle: "normal",
                    fontWeight: 700,
                    lineHeight: 24,
                    letterSpacing: -0.084,
                    marginTop: "2%",
                    marginLeft: "5%",
                }}
            >
                Why hire you?
            </Text>

            <View
                style={{
                    marginTop: "1.5%",
                    marginBottom: "4%",
                    marginLeft: "5%",
                    paddingRight: "5%",
                }}
            >
                <Text
                    style={{
                        color: "#000",
                        fontFamily: "Poppins",
                        fontSize: 12,
                        textAlign: "left",
                        fontStyle: "normal",
                        fontWeight: 400,
                        lineHeight: 24,
                        letterSpacing: -0.072,
                    }}
                >
                    {item.whyHireMe}
                </Text>
            </View>
            {item.status === "scheduled" ? (
                <Pressable
                    onPress={() => {
                        dispatch(
                            createChatThreadIfNessacaryThunk(
                                item.gigId,
                                item,
                                title,
                                item._id,
                                {
                                    name: item.firstName + " " + item.lastName,
                                    profilePicture: item.profilePicture.uri,
                                    pushNotificationKey:
                                        item?.pushNotificationKey,
                                }
                            )
                        );
                        (c => navigation.navigate(c.route, c.data))(
                            chat(
                                item.gigId,
                                item,
                                item._id,
                                title,
                                `${item.firstName} ${item.lastName}`,
                                false,
                                item?.pushNotificationKey
                            )
                        );
                    }}
                    style={styles.chatNowContainer}
                >
                    <Svg
                        width={23}
                        height={23}
                        viewBox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ marginRight: 10 }}
                    >
                        <Path
                            d="M8 8.625h8m-8 3.833h6m4-8.625c.796 0 1.559.303 2.121.842.563.54.879 1.27.879 2.033v7.667c0 .762-.316 1.494-.879 2.033A3.068 3.068 0 0118 17.25h-5l-5 2.875V17.25H6a3.068 3.068 0 01-2.121-.842A2.816 2.816 0 013 14.375V6.708c0-.762.316-1.493.879-2.033A3.067 3.067 0 016 3.833h12z"
                            stroke="#FFF"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </Svg>
                    <Text style={styles.chatNowTxt}>Chat Now</Text>
                </Pressable>
            ) : (
                <Pressable
                    onPress={hireStudent}
                    style={{
                        width: "100%",
                        paddingVertical: "4%",
                        borderBottomLeftRadius: 10,
                        borderBottomRightRadius: 10,
                        backgroundColor: "rgba(237.5, 64.5, 49, 1)",
                    }}
                >
                    <Text
                        style={{
                            color: "#FFF",
                            fontFamily: "Poppins",
                            fontSize: 17,
                            fontStyle: "normal",
                            fontWeight: "700",
                            letterSpacing: 0.17,
                            marginTop: "2.25%",
                            marginLeft: "38.5%",
                        }}
                    >
                        Hire Now
                    </Text>
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        padding: 15,
    },
    ProfileContainer: {
        width: "72%",
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
    },
    nameTxt: {
        color: "#000",
        fontFamily: "Poppins",
        fontSize: 17,
        fontStyle: "normal",
        fontWeight: 700,
        lineHeight: 24,
        width: "70%",
        marginLeft: 10,
    },
    hiredContainer: {
        // height: 30,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.BACKGROUND,
        borderRadius: 100,
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: colors.GREEN_LIGHT,
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOpacity: 0.15,
                shadowRadius: 5,
                shadowOffset: 10,
            },
            android: { elevation: 5 },
        }),
    },
    HiredTxt: { color: colors.GREEN, marginLeft: 3, fontWeight: "bold" },
    chatContainer: {
        height: 40,
        width: 40,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.BACKGROUND,
        padding: 23,
        borderRadius: 100,
        borderWidth: 0.6,
        borderColor: colors.BORDER,
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOpacity: 0.15,
                shadowRadius: 5,
                shadowOffset: 10,
            },
            android: { elevation: 5 },
        }),
    },
    chatNowContainer: {
        width: "100%",
        paddingVertical: "4%",
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        backgroundColor: "rgba(0,0,0,0.79)",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    chatNowTxt: {
        color: "#FFF",
        fontFamily: "Poppins",
        fontSize: 17,
        fontStyle: "normal",
        fontWeight: "700",
        letterSpacing: 0.17,
    },
});
