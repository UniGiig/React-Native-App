import { Text, View, FlatList, Pressable } from "react-native";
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
import { Image } from "react-native";
import constants from "../../../constants/constants";
import { updateApplicantsForGigIfNecessary } from "../../../redux/reducers/clientDataReducer";
import {
    chat,
    createChatThreadIfNessacaryThunk,
} from "../../../utils/handleSetup";
import FastImage from "react-native-fast-image";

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
        <>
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
                        fontStyle: "normal",
                        fontWeight: 700,
                        lineHeight: 34,
                        letterSpacing: 0.16,
                        alignSelf: "center",
                        marginTop: "4%",
                    }}
                >
                    {data.length} applicant{data.length > 1 && "s"}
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
        </>
    );
}

function Job({ item, navigation, token, title }) {
    const dispatch = useDispatch();

    const hireStudent = () => {
        navigation.navigate("Review Hire", {
            gigId: item.gigId,
            applicantId: item._id,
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
                width: "80%",
                borderRadius: 10,
                backgroundColor: "#FFF",
                justifyContent: "center",
                alignSelf: "center",
                marginTop: "5%",
            }}
        >
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: "100%",
                }}
            >
                <Pressable
                    onPress={() =>
                        navigation.navigate("Profile Screen", {
                            userId: item._id,
                        })
                    }
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-evenly",
                        alignItems: "center",
                        alignSelf: "flex-start",
                        marginTop: "5%",
                    }}
                >
                    <FastImage
                        style={{
                            alignSelf: "flex-start",
                            height: 58,
                            width: 58,
                            borderRadius: 34,
                        }}
                        source={item.profilePicture}
                    />

                    <Text
                        style={{
                            color: "#000",
                            fontFamily: "Poppins",
                            fontSize: 17,
                            fontStyle: "normal",
                            fontWeight: 700,
                            lineHeight: 24,
                            width: "52%",
                            marginLeft: "6%",
                        }}
                    >
                        {item.firstName} {item.lastName}
                    </Text>
                </Pressable>
                {/* This onpress is over complex - it uses the chat function to create data to pass to navigation.navigate. It's using an IIFE to avoid repetition */}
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
                    style={{
                        alignSelf: "flex-end",
                        alignContent: "center",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Svg
                        width={70}
                        height={70}
                        viewBox="0 0 70 70"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        // style={{ marginLeft: "70%", marginTop: "-12.5%" }}
                        style={{ position: "relative" }}
                    >
                        <G filter="url(#filter0_d_379_1917)">
                            {}
                            <Circle
                                cx={33}
                                cy={33}
                                r={20.5}
                                stroke="#000"
                                strokeOpacity={0.26}
                            />
                        </G>
                    </Svg>

                    <Svg
                        width={24}
                        height={23}
                        viewBox="0 0 24 23"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        // style={{ marginLeft: "76.25%", marginTop: "-14.25%" }}
                        style={{ position: "relative", top: -47 }}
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
        </View>
    );
}
