import { useState, useEffect } from "react";
import {
    Text,
    View,
    Pressable,
    Image,
    ScrollView,
    Alert,
    TextInput,
    ActivityIndicator,
    Platform,
} from "react-native";
import apis, { boringApiPostRequest } from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { useDispatch, useSelector } from "react-redux";
import { subtractDateAndFormat } from "../../utils/date";
import constants from "../../constants/constants";
import {
    fontSize,
    moderateScale,
    verticalScale,
} from "../../constants/responsive";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { capitalizeFirstLetter } from "../../utils/handleSetup";
import { updatePendingGigs } from "../../redux/reducers/studentDataReducer";
import { colors } from "../../constants/colors";
import { LinearGradient } from "expo-linear-gradient";

export default function ApplyScreen({ navigation, route: { params: data } }) {
    const dispatch = useDispatch();
    const item = useSelector(state => state.studentData.items[data._id]) || {};
    const token = useSelector(state => state.auth.token);
    const profileInfo = useSelector(state => state.auth.profileInfo);
    const [whyHireYou, setWhyHireYou] = useState("");
    const [isLoading, setLoading] = useState(false);
    const image = profileInfo?.profilePicture
        ? { uri: profileInfo.profilePicture }
        : constants.defaultProfilePic;

    const showAddress = data?.isShowLocation && data?.address?.length > 0;
    const showDate = !data?.isDateTimeFlexible;

    return (
        <KeyboardAwareScrollView style={{ backgroundColor: colors.BACKGROUND }}>
            <View
                style={{
                    marginHorizontal: 20,
                }}
            >
                <View style={{ justifyContent: "center", marginTop: 8 }}>
                    <Image
                        style={{
                            alignSelf: "center",
                            width: "100%",
                            height: 140,
                            resizeMode: "contain",
                        }}
                        source={require("../../../assets/review.png")}
                    />
                </View>

                <Text
                    style={{
                        textAlign: "center",
                        color: "rgba(0, 0, 0, 0.75)",
                        fontSize: 21,
                        fontWeight: "600",
                        lineHeight: 31,
                        marginTop: 20,
                        marginBottom: 20,
                    }}
                >
                    Review and Apply
                </Text>
                <View style={styles.mainContainer}>
                    <View
                        style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            width: "100%",
                        }}
                    >
                        <View style={{ width: "70%" }}>
                            <Text
                                style={{
                                    fontSize: 15,
                                    fontWeight: "600",
                                    lineHeight: 24,
                                    paddingTop: 10,
                                    width: "100%",
                                }}
                            >
                                {data?.title}
                            </Text>
                            <View
                                style={{
                                    flexDirection: "row",
                                    marginTop: 4,
                                    justifyContent: "space-between",
                                }}
                            >
                                <View
                                    style={{
                                        flexDirection: "row",
                                        marginTop: 4,
                                        // justifyContent: "space-between",
                                    }}
                                >
                                    <Text
                                        style={{
                                            color: "red",
                                            fontSize: 16,
                                            fontWeight: "700",
                                        }}
                                    >
                                        ${data?.price}/hr
                                    </Text>
                                    {data.recurringType === "onetime" &&
                                    !data.isDateTimeFlexible ? (
                                        <Text
                                            style={{
                                                fontSize: 16,
                                                fontWeight: "400",
                                            }}
                                        >
                                            {" "}
                                            |{" "}
                                            {subtractDateAndFormat(
                                                new Date(data?.endDateTime),
                                                new Date(data?.dateTime)
                                            )}
                                        </Text>
                                    ) : null}
                                </View>
                            </View>
                        </View>
                        <View
                            style={{
                                width: "30%",
                                alignItems: "center",
                            }}
                        >
                            <Image
                                style={{
                                    width: 40,
                                    height: 40,
                                    padding: 10,
                                    marginRight: "6%",
                                    borderRadius: 100,
                                }}
                                source={image}
                            />
                            <View style={{ alignItems: "center" }}>
                                <Text
                                    style={{ fontSize: 16, fontWeight: "700" }}
                                >
                                    {profileInfo.firstName}
                                </Text>
                                <Text
                                    style={{ fontSize: 16, fontWeight: "700" }}
                                >
                                    {profileInfo.lastName}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View>
                        {data?.recurringType ? (
                            <Text style={styles.calendarIcon}>
                                <Entypo
                                    name="cycle"
                                    size={moderateScale(15)}
                                    color="black"
                                />{" "}
                                {capitalizeFirstLetter(data?.recurringType)}
                            </Text>
                        ) : undefined}
                        {showDate ? (
                            <Text style={styles.calendarIcon}>
                                <AntDesign
                                    name="calendar"
                                    size={moderateScale(15)}
                                    color="black"
                                />{" "}
                                {new Date(data.dateTime).toLocaleDateString(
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
                        {showDate ? (
                            <Text style={styles.clockIcon}>
                                <AntDesign
                                    name="clockcircleo"
                                    size={moderateScale(15)}
                                    color="black"
                                />{" "}
                                {new Date(data.dateTime).toLocaleTimeString(
                                    undefined,
                                    { hour: "numeric", minute: "2-digit" }
                                )}
                            </Text>
                        ) : null}
                        {showAddress ? (
                            <Text style={styles.addressText}>
                                <Entypo name="map" size={15} color="black" />{" "}
                                {data?.address}
                            </Text>
                        ) : undefined}

                        {data.isVirtual && (
                            <Text style={styles.addressText}>
                                <Entypo
                                    name="browser"
                                    size={15}
                                    color="black"
                                />
                                {"  "}
                                Virtual
                            </Text>
                        )}

                        {data.isInPerson && (
                            <Text style={styles.addressText}>
                                <Entypo name="users" size={15} color="black" />
                                {"  "}
                                In Person
                            </Text>
                        )}

                        <Text
                            style={{
                                fontSize: fontSize(13),
                                lineHeight: 24,
                                paddingTop: 6,
                                width: "50%",
                            }}
                        >
                            Why Hire You?
                        </Text>
                        <TextInput
                            style={{
                                fontSize: fontSize(12),
                                width: "100%",
                                height: verticalScale(76),
                                borderRadius: 8,
                                borderWidth: 1,
                                borderStyle: "solid",
                                borderColor: "rgba(0, 0, 0, 0.22)",
                                marginTop: 10,
                                paddingLeft: 15,
                                paddingTop: 15,
                            }}
                            maxLength={160}
                            placeholder="Tell us why we should hire you"
                            placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                            multiline={true}
                            value={whyHireYou}
                            onChangeText={setWhyHireYou}
                        />
                        <Text
                            style={{
                                fontSize: 10,
                                padding: 6,
                            }}
                        >
                            {whyHireYou.length}/160
                        </Text>
                    </View>
                </View>
                <Pressable
                    style={{
                        width: "100%",
                        alignItems: "center",
                        borderRadius: 11,
                        marginTop: "6%",
                        marginBottom: 25,
                    }}
                    disabled={isLoading}
                    onPress={() => {
                        if (!whyHireYou.length) {
                            Alert.alert("Error", "Please enter why hire you");
                            return;
                        }
                        setLoading(true);
                        boringApiPostRequest({
                            endPoint: endpoints.applyGig,
                            data: {
                                gigId: data._id,
                                whyHireMe: whyHireYou,
                            },
                            token: token,
                            success: () => {
                                setLoading(false);
                                Alert.alert(
                                    "Applied to Gig",
                                    "You have succesfully aplied to your gig!"
                                );
                                dispatch(updatePendingGigs);
                                navigation.navigate("Home");
                            },
                            failure: e => {
                                setLoading(false);
                                navigation.navigate("Home");
                            },
                        });
                    }}
                >
                    <LinearGradient
                        colors={["#F26647", "#E91B1B"]}
                        style={{
                            borderRadius: 11,
                            backgroundColor:
                                "linear-gradient(122deg,  0%,  100%)",
                            width: "100%",
                            justifyContent: "center",
                            alignItems: "center",
                            paddingVertical: 15,
                        }}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        {isLoading ? (
                            <ActivityIndicator />
                        ) : (
                            <Text
                                style={{
                                    fontSize: 18,
                                    color: "#FFF",
                                    fontWeight: "700",
                                }}
                            >
                                Submit
                            </Text>
                        )}
                    </LinearGradient>

                    {/* {isLoading ? (
                        <ActivityIndicator />
                    ) : (
                        <Text
                            style={{
                                fontSize: 18,
                                color: "#FFF",
                                fontWeight: "700",
                            }}
                        >
                            Submit
                        </Text>
                    )} */}
                </Pressable>
            </View>
        </KeyboardAwareScrollView>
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
    mainContainer: {
        padding: 15,
        width: "100%",
        borderRadius: 10,
        backgroundColor: colors.BACKGROUND,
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
    },
};
