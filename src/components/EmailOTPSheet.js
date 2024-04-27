import {
    Dimensions,
    Text,
    View,
    Keyboard,
    StyleSheet,
    ActivityIndicator,
} from "react-native";
import { useRef, useState } from "react";
import BottomSheet from "@gorhom/bottom-sheet";
import { SharedStyles } from "../screens/SharedStyles";
import { useSelector } from "react-redux";
import { endpoints } from "../api_services/endpoints";
import { boringApiPostRequest } from "../api_services/apis";
import React from "react";
import TouchableOpacity from "../components/TouchableOpacity";
import { Circle, Path, Svg } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import OtpInputs from "react-native-otp-inputs";
import { BlurView } from "expo-blur";
import { moderateScale } from "../constants/responsive";
import { KeyboardAvoidingView } from "react-native";
import { colors } from "../constants/colors";

export default function EmailOTPSheet({ navigation, sendOtp }) {
    const [lastClickTime, setLastClickTime] = useState(new Date().getTime());
    const token = useSelector(state => state.auth.token);
    const studentAuthData = useSelector(state => state.otpData);
    const sheetRef = useRef(null);

    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setLoading] = useState(false);

    const submitOTP = () => {
        setLoading(true);
        boringApiPostRequest({
            endPoint: endpoints.verifyEmailOtp,
            data: {
                email: studentAuthData.email,
                otp,
            },
            failure: e => {
                setError(e);
                setLoading(false);
            },
            success: () => {
                navigation.navigate("Student Sign Up 1");
                setLoading(false);
            },
            token,
        });
    };

    Keyboard.addListener("keyboardDidShow", () => {
        sheetRef.current?.snapToIndex(1);
    });

    Keyboard.addListener("keyboardDidHide", () => {
        sheetRef.current?.snapToIndex(0);
    });

    const onResend = () => {
        var delta = new Date().getTime() - lastClickTime;
        if (delta < 5000) {
            return;
        }
        setLastClickTime(new Date().getTime());
        sendOtp();
    };
    return (
        <BlurView
            intensity={5}
            style={{
                position: "absolute",
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                zIndex: 999999,
                backgroundColor: "rgba(0, 0, 0, 0.6)",
            }}
        >
            <BottomSheet snapPoints={["70%", "83%"]} index={0} ref={sheetRef}>
                <View
                    style={{
                        flex: 1,
                        borderRadius: 40,
                        backgroundColor: colors.BACKGROUND,
                        alignItems: "center",
                        padding: 15,
                    }}
                >
                    <View
                        style={{
                            width: moderateScale(100),
                            height: moderateScale(100),
                            borderRadius: 191,
                            backgroundColor: "rgba(0, 0, 0, 0.05)",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <View>
                            <Svg
                                width={60}
                                height={40}
                                viewBox="0 0 100 80"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <Path
                                    d="M4.279 4.464V.644a3.82 3.82 0 00-3.82 3.82h3.82zm91.671 0h3.82a3.82 3.82 0 00-3.82-3.82v3.82zM4.279 8.284H95.95V.644H4.279v7.64zm87.851-3.82V65.58h7.64V4.464h-7.64zm-6.366 67.48h-71.3v7.64h71.3v-7.64zM8.098 65.58V4.464H.458V65.58h7.64zm6.366 6.366a6.368 6.368 0 01-6.366-6.366H.458a14.005 14.005 0 0014.006 14.005v-7.64zm77.666-6.366a6.368 6.368 0 01-6.366 6.366v7.639A14.005 14.005 0 0099.77 65.579h-7.64z"
                                    fill="#EC3229"
                                />
                                <Path
                                    d="M5.162 5.264L50.114 49.29 93.551 6.274"
                                    stroke="#EC3229"
                                    strokeWidth={8.5}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </Svg>
                            <Svg
                                width={25}
                                height={26}
                                viewBox="0 0 25 26"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{
                                    position: "absolute",
                                    top: -10,
                                    right: -10,
                                }}
                            >
                                <Circle
                                    cx={12.4419}
                                    cy={12.7674}
                                    r={12.3953}
                                    fill="#fff"
                                />
                            </Svg>
                            <Svg
                                width={6}
                                height={11}
                                viewBox="0 0 6 11"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{
                                    position: "absolute",
                                    top: -2.5,
                                    right: 0,
                                }}
                            >
                                <Path
                                    d="M3.065 3.53l-1.59.72-.99-2.235L3.8.5h1.905V11h-2.64V3.53z"
                                    fill="#EC3229"
                                />
                            </Svg>
                        </View>
                    </View>
                    {error && <Text style={{ color: "#EC3229" }}>{error}</Text>}
                    <Text
                        style={{
                            color: "rgba(26, 28, 31, 0.58)",
                            textAlign: "center",
                            fontSize: 15,
                            fontFamily: "PoppinsRegular",
                            lineHeight: 20,
                            marginVertical: 10,
                        }}
                    >
                        Please enter the 6 digit code sent to{"\n"}
                        {studentAuthData.email}
                    </Text>

                    <KeyboardAvoidingView
                        behavior={Platform.OS === "ios" ? "padding" : "height"}
                    >
                        <View
                            style={{ flexDirection: "row", marginVertical: 10 }}
                        >
                            <OtpInputs
                                handleChange={setOtp}
                                numberOfInputs={6}
                                style={{ flexDirection: "row" }}
                                inputStyles={{
                                    textAlign: "center",
                                    width: 46,
                                    height: 49,
                                    borderRadius: 9,
                                    borderWidth: 1,
                                    borderStyle: "solid",
                                    borderColor: "rgba(0, 0, 0, 0.28)",
                                    marginRight: 7,
                                }}
                            />
                        </View>
                    </KeyboardAvoidingView>
                    <TouchableOpacity onPress={onResend}>
                        <Text
                            style={{
                                color: "#000",
                                textAlign: "center",
                                fontSize: 14,
                                fontFamily: "PoppinsBold",
                                fontWeight: "500",
                                lineHeight: 20,
                                textDecorationLine: "underline",
                                marginTop: 10,
                                marginBottom: 20,
                            }}
                        >
                            Resend Code
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity disabled={isLoading} onPress={submitOTP}>
                        <LinearGradient
                            colors={["#F26647", "#E91B1B"]}
                            style={{
                                borderRadius: 11,
                                width: 319,
                                height: 58.748,
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            {isLoading ? (
                                <ActivityIndicator />
                            ) : (
                                <Text
                                    style={{
                                        fontFamily: "PoppinsBold",
                                        fontSize: 20,
                                        color: "#fff",
                                    }}
                                >
                                    Verify
                                </Text>
                            )}
                        </LinearGradient>
                    </TouchableOpacity>

                    <Text style={styles.note}>
                        Didn't get the code? Please check your junk/spam folder
                        for the email.
                    </Text>
                </View>
            </BottomSheet>
        </BlurView>
    );
}

const styles = StyleSheet.create({
    note: {
        width: 319,
        color: "rgba(26, 28, 31, 0.58)",
        textAlign: "center",
        fontSize: 14,
        fontFamily: "PoppinsRegular",
        lineHeight: 20,
        marginTop: 20,
    },
});
