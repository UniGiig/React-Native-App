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
    const applicantInfo = allApplicants.find(
        applicant => applicant._id === applicantId
    );

    const data = gigInfo;

    const showAddress = data?.isShowLocation && data?.address?.length > 0;
    const showDate = !data?.isDateTimeFlexible;

    const title = data.title;
    return (
        <ScrollView>
            <View
                style={{
                    paddingRight: 20,
                    paddingLeft: 20,
                    alignItems: "center",
                    marginTop: "4%",
                }}
            >
                <Image
                    style={{
                        alignSelf: "center",
                        width: 138,
                        height: 138,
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
                        paddingTop: "8%",
                    }}
                >
                    {applicantInfo.firstName} {applicantInfo.lastName}
                </Text>
                <Text
                    style={{
                        paddingTop: "8%",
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
                        marginVertical: "2%",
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
                        <Text style={{ fontSize: 20, fontWeight: "semibold" }}>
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
                            style={[styles.middle_item_group, { fontSize: 15 }]}
                        >
                            {whyHireMe}
                        </Text>
                    ) : null}
                </View>

                {error && <Text style={{ color: "#E91B1B" }}>{error}</Text>}

                <Pressable
                    style={{
                        width: 300,
                        height: 50,
                        backgroundColor: "#F26647",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 11,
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
                    {isLoading ? (
                        <ActivityIndicator />
                    ) : (
                        <Text
                            style={{
                                fontSize: 20,
                                alignSelf: "center",
                                color: "#FFF",
                                fontFamily: "PoppinsBold",
                            }}
                        >
                            Hire
                        </Text>
                    )}
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    middle_item_group: {
        fontSize: 20,
        paddingTop: "3%",
    },
});
