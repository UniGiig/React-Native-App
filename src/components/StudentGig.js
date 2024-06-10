import { View, Text, StyleSheet, Platform, Pressable, TouchableOpacity } from "react-native";
import React from "react";
import {useState, useEffect} from "react";
import { colors } from "../constants/colors";
import { subtractDateAndFormat } from "../utils/date";
import { Image } from "expo-image";
import { capitalizeFirstLetter } from "../utils/handleSetup";
import { Path, Svg } from "react-native-svg";
import AddressView from "./AddressView";
import { fontSize } from "../constants/responsive";
import constants from "../constants/constants";
import { Entypo } from "@expo/vector-icons";
import StdScheduledBottom from "./StdScheduledBottom";
import StdAppliedBottom from "./StdAppliedBottom";

export default function StudentGig({ data, navigation, isScheduled }) {
    const showAddress = data?.isShowLocation && data?.address?.length > 0;
    const [isExpanded, setIsExpanded] = useState(false);
    const [showToggle, setShowToggle] = useState(false);
    const toggleExpand = () => {
        setIsExpanded(!isExpanded);
    };

    useEffect(() => {
        setIsExpanded(false);
        setShowToggle(false);
    }, [data]);

    const handleTextLayout = event => {
        const { lines } = event.nativeEvent;
        if (lines.length > 1) {
            setShowToggle(true);
        }
    };

    const showDate = !data?.isDateTimeFlexible;
    return (
        <View style={styles.container}>
            <View style={styles.mainContainer}>
                <View style={styles.headerContainer}>
                    <View style={styles.headerLeft}>
                        <View>
                            <Pressable
                                onPress={e => {
                                    navigation.navigate(
                                        "ViewGigStudent",
                                        JSON.stringify(data)
                                    );
                                }}
                            >
                                <Text style={styles.title}>{data.title}</Text>
                            </Pressable>

                            <View style={{ flexDirection: "row" }}>
                                <Text style={styles.perHour}>
                                    ${data.price}/hr
                                </Text>

                                {/* <Text style={styles.totalHour}>
                                    {"  "}|{" "}
                                    {subtractDateAndFormat(
                                        new Date(data.endDateTime),
                                        new Date(data.dateTime)
                                    )}
                                </Text> */}
                            </View>
                        </View>
                    </View>

                    <Pressable>
                        <Image
                            source={
                                data.client?.profilePicture
                                    ? { uri: data.client.profilePicture }
                                    : constants.defaultProfilePic
                            }
                            style={styles.profileContainer}
                        />
                        <View style={{ marginTop: 2 }}>
                            <Text style={styles.firstName}>
                                {data.client.firstName}
                            </Text>
                            <Text style={styles.firstName}>
                                {data.client.lastName}
                            </Text>
                        </View>
                    </Pressable>
                </View>
                <View style={styles.lowerInformation}>
                    <View style={styles.lowInfoLeftSide}>
                        {data?.recurringType ? (
                            <View style={styles.middle_item_group}>
                                <Entypo name="cycle" size={20} color="black" />

                                <Text style={styles.middle_item_text}>
                                    {capitalizeFirstLetter(data.recurringType)}
                                </Text>
                            </View>
                        ) : undefined}

                        {showDate ? (
                            <>
                                <View style={styles.middle_item_group}>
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

                                    <Text style={styles.middle_item_text}>
                                        {new Date(
                                            data.dateTime
                                        ).toLocaleDateString()}
                                    </Text>
                                </View>
                                <View style={styles.middle_item_group}>
                                    <Svg
                                        width={19}
                                        height={19}
                                        viewBox="0 0 19 19"
                                        fill="none"
                                    >
                                        <Path
                                            d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
                                            fill="#000"
                                        />
                                    </Svg>

                                    <Text style={styles.middle_item_text}>
                                        {new Date(
                                            data.dateTime
                                        ).toLocaleTimeString(undefined, {
                                            hour: "numeric",
                                            minute: "numeric",
                                            dayPeriod: "short",
                                        })}
                                    </Text>
                                </View>
                            </>
                        ) : null}

                        {showAddress ? (
                            <AddressView address={data.address} />
                        ) : null}
                    </View>
                    <View style={styles.lowInfoRightSide}>
                        <Text
                            style={[
                                {
                                    fontFamily: "PoppinsSemiBold",
                                    fontSize: 13,
                                    flexShrink: 1,
                                    flexWrap: "wrap",
                                    textAlign: "right",
                                },
                                data?.status === "unlist"
                                    ? { color: colors.PRIMARY_COLOR }
                                    : data?.status === "completed"
                                    ? { color: colors.GREEN }
                                    : data?.applyStatus ||
                                      data?.status === "canceled"
                                    ? { color: colors.RED }
                                    : { color: colors.SECONDORY_COLOR },
                            ]}
                            numberOfLines={1}
                            ellipsizeMode="tail"
                        >
                            {data?.status === "unlist"
                                ? "Unlisted"
                                : data?.status === "completed"
                                ? "Completed"
                                : data?.applyStatus === "canceled"
                                ? "Cancelled by You"
                                : data?.status === "canceled"
                                ? "Cancelled by Client"
                                : data?.status === "expired"
                                ? "Expired"
                                : ""}
                        </Text>
                    </View>
                </View>
                {data?.applyStatus === "canceled" && (
                    <View style={{ width: "100%", marginTop: 10 }}>
                        <View style={styles.reasonContainer}>
                            <Text
                                style={styles.reasonText}
                                numberOfLines={isExpanded ? undefined : 1}
                                ellipsizeMode={isExpanded ? undefined : "tail"}
                                onTextLayout={
                                    isExpanded ? undefined : handleTextLayout
                                }
                            >
                                Reason for Cancelation: {data?.reason}
                            </Text>
                            {!isExpanded && showToggle && (
                                <TouchableOpacity onPress={toggleExpand}>
                                    <Text style={styles.toggleText}>
                                        Show More
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>
                        {isExpanded && (
                            <TouchableOpacity onPress={toggleExpand}>
                                <Text style={styles.toggleText}>Show Less</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                )}
            </View>

            {isScheduled ? (
                <StdScheduledBottom data={data} navigation={navigation} />
            ) : (
                <StdAppliedBottom data={data} navigation={navigation} />
            )}
        </View>
    );
}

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
        width: "80%",
        borderRadius: 10,
        backgroundColor: colors.BACKGROUND,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        marginTop: "5%",
    },
    mainContainer: {
        width: "100%",
        paddingHorizontal: 15,
        paddingTop: 15,
    },
    headerContainer: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    lowerInformation: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        width: "100%",
    },
    lowInfoRightSide: {
        flex: 1,
    },
    lowInfoLeftSide: {
        flex: 1,
        alignItems: "flex-end",
    },
    headerLeft: {
        width: "70%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignSelf: "flex-start",
    },
    title: {
        color: "rgba(0,0,0,0.81)",
        fontFamily: "PoppinsSemiBold",
        fontSize: 15,
        lineHeight: 24,
        letterSpacing: -0.09,
    },
    perHour: {
        fontFamily: "PoppinsBold",
        fontSize: fontSize(12),
        lineHeight: 28,
        letterSpacing: 0.16,
        color: "rgba(238, 65, 49, 1)",
    },
    totalHour: {
        color: "#263238",
        fontFamily: "Poppins",
        fontSize: fontSize(12),
        lineHeight: 28,
        letterSpacing: 0.15,
        paddingLeft: "2%",
    },
    profileContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        alignSelf: "center",
        marginTop: "5%",
    },
    firstName: {
        color: "#000",
        fontFamily: "PoppinsSemiBold",
        fontSize: 13,
        alignSelf: "center",
    },
    middle_item_group: {
        flexDirection: "row",
        alignSelf: "flex-start",
        alignItems: "center",
        justifyContent: "flex-start",
        marginBottom: 6,
        width: "100%",
    },
    middle_item_text: {
        color: "#263238",
        fontFamily: "Poppins",
        fontSize: fontSize(14),
        letterSpacing: 0.13,
        width: "85%",
        marginLeft: 15,
    },
    reasonText: {
        fontSize: 12,
        color: "#555",
        flex: 1,
    },
    toggleText: {
        fontSize: 12,
        color: "#007BFF",
        // marginLeft: 10,
    },
    reasonContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
});
