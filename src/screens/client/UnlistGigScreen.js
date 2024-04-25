// /@ts-check
import React from "react";
import { useEffect, useState } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
    Alert,
    ActivityIndicator,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-root-toast";
import { MaterialIcons } from "@expo/vector-icons";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import {
    fontSize,
    verticalScale,
    windowWidth,
    moderateScale,
} from "../../constants/responsive.js";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../constants/colors.js";
import apis from "../../api_services/apis.js";
import { endpoints } from "../../api_services/endpoints";
import { updateHomeGigs } from "../../redux/reducers/clientDataReducer.js";
export default function UnlistGigScreen({ navigation, route }) {
    const dispatch = useDispatch();
    const { gigId, gigData = {} } = route.params;
    const data = useSelector(state => state.clientData.scheduledGigs[gigId]);
    const token = useSelector(state => state.auth.token);
    const [reason, setReason] = useState("");
    const [loader, setLoader] = useState(false);

    const onUnlist = () => {
        setLoader(true);
        apis.putApiCall(
            `${endpoints.unlistGig}`,
            {
                Id: gigData._id || data._id,
            },
            token,
            res => {
                setLoader(false);
                Toast.show("Gig successfully unlisted", {
                    duration: Toast.durations.LONG,
                });
                apis.getApiCall(endpoints.client.clientRequest, "", token);
                dispatch(updateHomeGigs);
                navigation.reset({
                    index: 0,
                    routes: [
                        {
                            name: "Home Stack",
                            params: { screen: "Client Home Screen" },
                        },
                    ],
                });
            },
            () => {
                setLoader(false);
            }
        );
    };

    return (
        <>
            <KeyboardAwareScrollView
                keyboardDismissMode="interactive"
                keyboardShouldPersistTaps="handled"
                style={{
                    flex: 1,
                    width: windowWidth,
                    paddingHorizontal: moderateScale(30),
                    backgroundColor: "white",
                }}
            >
                <View
                    style={{
                        flex: 1,
                        justifyContent: "center",
                    }}
                >
                    <View style={styles.txtWrapper}>
                        <Text
                            style={{
                                color: colors.FONT_PRIMARY,
                                textAlign: "center",
                                fontSize: 20,
                                fontStyle: "normal",
                            }}
                        >
                            Are you sure you wasnt to unlist this Gig?
                        </Text>
                    </View>
                    {/* <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                        }}
                    >
                        <MaterialIcons name="message" size={24} color="black" />
                        <Text
                            style={{
                                color: colors.FONT_PRIMARY,
                                textAlign: "center",
                                fontSize: 20,
                                fontStyle: "normal",
                                marginLeft: 10,
                                paddingBottom: 4,
                            }}
                        >
                            Reason for unlisting
                        </Text>
                    </View>
                    <TextInput
                        style={styles.input}
                        placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                        multiline={true}
                        value={reason}
                        onChangeText={setReason}
                    /> */}
                    <Pressable
                        style={{
                            width: "100%",
                            height: 58,
                            backgroundColor: "#F26647",
                            alignSelf: "center",
                            alignItems: "center",
                            borderRadius: 11,
                            marginBottom: 23,
                        }}
                        disabled={loader}
                        onPress={() => {
                            // if (
                            //     !
                            //         reason
                            // ) {
                            //     Alert.alert(
                            //         "One or more required fields are missing"
                            //     );
                            //     return;
                            // }

                            onUnlist();
                        }}
                    >
                        <LinearGradient
                            colors={["#F26647", "#E91B1B"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={[styles.baseSelector]}
                        >
                            {loader ? (
                                <ActivityIndicator
                                    size={"small"}
                                    color={"#FFF"}
                                    style={{ alignSelf: "center" }}
                                />
                            ) : (
                                <Text style={[styles.buttonTxt]}>
                                    Yes, Unlist
                                </Text>
                            )}
                        </LinearGradient>
                    </Pressable>
                    <Pressable
                        style={{
                            width: "100%",
                            height: 58,
                            backgroundColor: "white",
                            alignSelf: "center",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 11,
                            borderWidth: 2,
                            borderColor: colors.BORDER,
                        }}
                        onPress={() => {
                            navigation.goBack();
                        }}
                    >
                        <Text style={[styles.buttonNoTxt]}>
                            No, Don't unlist
                        </Text>
                    </Pressable>
                </View>
            </KeyboardAwareScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    option: { fontSize: 20 },
    switches: {
        marginTop: verticalScale(10),
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
    },
    txtWrapper: {
        width: "100%",
        justifyContent: "center",
        textAlign: "center",
        paddingVertical: 60,
        paddingHorizontal: 40,
    },
    baseSelector: {
        borderRadius: 12,
        height: "100%",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    input: {
        fontSize: fontSize(10),
        width: "100%",
        height: verticalScale(70),
        borderRadius: 8,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(0, 0, 0, 0.22)",
        marginTop: 8,
        marginBottom: 23,
        padding: 10,
        paddingTop: 15,
    },
    buttonTxt: {
        color: "#FFF",
        lineHeight: 28,
        fontSize: 18,
        fontFamily: "PoppinsBold",
    },
    buttonNoTxt: {
        color: colors.FONT_SECONDORY,
        lineHeight: 28,
        fontSize: 18,
        fontFamily: "PoppinsBold",
    },
});
