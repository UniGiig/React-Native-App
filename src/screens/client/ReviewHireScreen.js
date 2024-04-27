import {
    View,
    Text,
    TextInput,
    ScrollView,
    Pressable,
    Alert,
    StyleSheet,
    ActivityIndicator,
} from "react-native";
import { useState, useEffect } from "react";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { verticalScale, fontSize } from "../../constants/responsive";
import { useDispatch, useSelector } from "react-redux";
import { boringApiPostRequest } from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { subtractDateAndFormat } from "../../utils/date";
import constants from "../../constants/constants";
import { capitalizeFirstLetter } from "../../utils/handleSetup";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../constants/colors";

export default function ReviewHireScreen({ navigation, route }) {
    const { gigId, applicantId, whyHireMe } = route.params;
    const token = useSelector(state => state.auth.token);
    const allApplicants = useSelector(
        state => state.clientData.applicants[gigId]
    );
    const gigInfo =
        useSelector(
            state =>
                state.clientData.requestsGigs.find(val => val._id === gigId) ||
                state.clientData.pastGigs.find(val => val._id === gigId)
        ) || {};
    const [error, setError] = useState(false);
    const [isLoading, setLoading] = useState(false);
    const [comment, setComment] = useState("");

    const applicantInfo = allApplicants.find(
        applicant => applicant._id === applicantId
    );
    const data = gigInfo;
    const showAddress = data?.isShowLocation && data?.address?.length > 0;
    const showDate = !data?.isDateTimeFlexible;
    const title = data.title;

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: colors.BACKGROUND,
                padding: 20,
            }}
        >
            <ScrollView>
                <View
                    style={{
                        width: "100%",
                        alignItems: "center",
                    }}
                >
                    <Image
                        style={{
                            alignSelf: "center",
                            width: 140,
                            height: 140,
                            borderRadius: 100,
                        }}
                        source={
                            applicantInfo.profilePicture
                                ? { uri: applicantInfo.profilePicture }
                                : constants.defaultProfilePic
                        }
                    />
                    <Text
                        style={{
                            fontSize: 17,
                            fontFamily: "PoppinsBold",
                            marginTop: 20,
                        }}
                    >
                        {applicantInfo.firstName} {applicantInfo.lastName}
                    </Text>
                </View>
                <View
                    style={{
                        width: "100%",
                        alignItems: "flex-start",
                        marginTop: 20,
                    }}
                >
                    <Text
                        style={{
                            fontSize: 20,
                            fontWeight: "500",
                        }}
                    >
                        {title}
                    </Text>

                    <View
                        style={{
                            alignSelf: "flex-start",
                            fontSize: 20,
                            justifyContent: "space-between",
                            marginVertical: 20,
                            width: "100%",
                        }}
                    >
                        <View
                            style={{
                                flexDirection: "row",
                                fontSize: 20,
                                paddingTop: "1%",
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 20,
                                    fontWeight: "700",
                                    letterSpacing: 0.16,
                                    color: "rgba(242,101,72,1)",
                                }}
                            >
                                ${data.price}/hr
                            </Text>
                            <Text
                                style={{ fontSize: 20, fontWeight: "semibold" }}
                            >
                                {data.dateTimeFlexible === true &&
                                    "     Negotiable"}
                            </Text>
                        </View>
                        {data?.recurringType === "onetime" &&
                        !data?.isDateTimeFlexible ? (
                            <Text style={styles.middle_item_group}>
                                Duration:{" "}
                                {subtractDateAndFormat(
                                    new Date(data.endDateTime),
                                    new Date(data.dateTime)
                                )}
                            </Text>
                        ) : null}
                        {data?.recurringType ? (
                            <Text style={styles.middle_item_group}>
                                <Entypo name="cycle" size={20} color="black" />{" "}
                                {capitalizeFirstLetter(data?.recurringType)}
                            </Text>
                        ) : undefined}
                        {showDate ? (
                            <Text style={styles.middle_item_group}>
                                <AntDesign
                                    name="calendar"
                                    size={24}
                                    color="black"
                                />{" "}
                                {new Date(data.dateTime).toLocaleDateString()}
                            </Text>
                        ) : undefined}
                        {showDate ? (
                            <Text style={styles.middle_item_group}>
                                <AntDesign
                                    name="clockcircleo"
                                    size={24}
                                    color="black"
                                />{" "}
                                {new Date(data.dateTime).toLocaleTimeString(
                                    undefined,
                                    {
                                        hour: "numeric",
                                        minute: "numeric",
                                        dayPeriod: "short",
                                    }
                                )}
                            </Text>
                        ) : undefined}
                        {showAddress ? (
                            <Text style={styles.middle_item_group}>
                                <Entypo name="map" size={24} color="black" />{" "}
                                {data.address}
                            </Text>
                        ) : undefined}

                        {whyHireMe ? (
                            <Text
                                style={[
                                    styles.middle_item_group,
                                    { fontSize: 15 },
                                ]}
                            >
                                {whyHireMe}
                            </Text>
                        ) : null}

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
                            placeholder="Comments(optional)"
                            placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                            multiline={true}
                            value={comment}
                            onChangeText={setComment}
                        />
                        <Text
                            style={{
                                fontSize: 10,
                                padding: 6,
                            }}
                        >
                            {comment.length}/160
                        </Text>
                    </View>
                    <Pressable
                        style={{
                            width: "100%",
                            height: 50,
                            backgroundColor: "#F26647",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 10,
                            marginTop: 15,
                        }}
                        disabled={isLoading}
                        onPress={() => {
                            setLoading(true);
                            boringApiPostRequest({
                                endPoint: endpoints.client.hireStudent,
                                data: {
                                    applicantId,
                                    gigId,
                                },
                                token: token,
                                success: res => {
                                    setLoading(false);
                                    Alert.alert(
                                        "You have succesfully hired " +
                                            applicantInfo.firstName +
                                            " for " +
                                            title +
                                            "."
                                    );
                                    navigation.navigate("Client Home Screen");
                                },
                                failure: e => {
                                    setError(e);
                                    setLoading(false);
                                    navigation.navigate("Client Home Screen");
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
                                    Hire
                                </Text>
                            )}
                        </LinearGradient>
                    </Pressable>
                </View>

                {error && <Text style={{ color: "#E91B1B" }}>{error}</Text>}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    middle_item_group: {
        fontSize: 20,
        paddingTop: "3%",
    },
});
