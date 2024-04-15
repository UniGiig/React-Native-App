// /@ts-check
import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { View, Text, Modal, StyleSheet, ScrollView } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useDispatch, useSelector } from "react-redux";
import { apiPostRequest } from "../redux/reducers/otpDataReducer";
import { endpoints } from "../api_services/endpoints";
import * as Clipboard from "expo-clipboard";
import BottomSheet, { BottomSheetBackdrop } from "@gorhom/bottom-sheet";
import OtpInputs from "react-native-otp-inputs";
import {
    fontSize,
    moderateScale,
    verticalScale,
} from "../constants/responsive";
import messaging from "@react-native-firebase/messaging";
import { appLoader, login } from "../redux/reducers/authReducer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import TouchableOpacity from "./TouchableOpacity";

export default function OTPSheet({
    number,
    navigation,
    isModal,
    setModal,
    tempData,
    sendOTP,
}) {
    const otpRef = useRef(null);
    const sheetRef = useRef(null);
    const snapPoints = useMemo(() => ["75%"], []);
    const dispatch = useDispatch();
    const clientAuthData = useSelector(state => state.otpData);
    const [error, setError] = useState("");
    const [otp, setOtp] = useState("");
    const [lastClickTime, setLastClickTime] = useState(new Date().getTime());

    const handleOTPChange = async value => {
        setOtp(value);
        if (value.length === 6) {
            dispatch(appLoader(true));
            await submitOTP(value);
        }
    };

    async function submitOTP(val) {
        dispatch(
            apiPostRequest({
                endPoint: endpoints.verifyOtp,
                data: {
                    mobileNo: clientAuthData.phoneNumber,
                    countryCode: clientAuthData.countryCode,
                    otp: val || otp,
                },
                failure: error => {
                    dispatch(appLoader(false));
                    setError(error);
                },
                success,
                action: data => {
                    setModal(false);
                    dispatch(appLoader(false));
                    if (!data.data.userSignup) {
                        return login({ isClient: true });
                    } else {
                        return null;
                    }
                },
            })
        );

        // dispatch(login({ isClient: true }));
        // navigation.navigate("Client Sign Up 1");
    }

    const success = async data => {
        setModal(false);
        data.data.userSignup && messaging().requestPermission();
        data.data.userSignup && navigation.navigate("Client Sign Up 1");
        await AsyncStorage.setItem("UserInfo", JSON.stringify(tempData));
        dispatch(appLoader(false));
    };
    const handleCellTextChange = async (text, i) => {
        const clippedText = await Clipboard.getStringAsync();
        // const clippedText = "123456";
        if (
            clippedText.slice(0, 1) === text &&
            clippedText.length === 6 &&
            i === 0
        ) {
            otpRef.current?.setValue(clippedText, true);
        }
    };

    const renderBackdrop = useCallback(
        props => (
            <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
            />
        ),
        []
    );

    const onResend = () => {
        var delta = new Date().getTime() - lastClickTime;
        if (delta < 5000) {
            return;
        }
        setLastClickTime(new Date().getTime());
        sendOTP();
    };

    return (
        <Modal
            statusBarTranslucent={true}
            visible={isModal}
            transparent={true}
            onRequestClose={() => setModal(false)}
        >
            <View style={styles.modalContainer}>
                <BottomSheet
                    ref={sheetRef}
                    snapPoints={snapPoints}
                    enablePanDownToClose={true}
                    onClose={() => setModal(false)}
                    backdropComponent={renderBackdrop}
                    backgroundStyle={{ borderRadius: moderateScale(70) }}
                >
                    <ScrollView
                        contentContainerStyle={styles.bottomSheetContainer}
                    >
                        <View style={styles.circleContainer}>
                            <Svg
                                width={50}
                                height={50}
                                viewBox="0 0 103 103"
                                fill="none"
                            >
                                <Path
                                    d="M47.208 68.667a4.292 4.292 0 000 8.583h8.584a4.291 4.291 0 100-8.583h-8.584zM38.625 8.583A12.875 12.875 0 0025.75 21.458v60.084a12.875 12.875 0 0012.875 12.875h25.75A12.875 12.875 0 0077.25 81.542V21.458A12.875 12.875 0 0064.375 8.583h-25.75zm-4.292 12.875a4.292 4.292 0 014.292-4.291h25.75a4.292 4.292 0 014.292 4.291v60.084a4.292 4.292 0 01-4.292 4.291h-25.75a4.292 4.292 0 01-4.292-4.291V21.458z"
                                    fill="#EC3229"
                                />
                            </Svg>
                        </View>
                        <Text style={styles.textStyle}>
                            Please enter the 6 digit code sent to{"\n"}
                            {"+1 " + number}
                        </Text>
                        <OtpInputs
                            handleChange={handleOTPChange}
                            numberOfInputs={6}
                            selectTextOnFocus={true}
                            style={{
                                flexDirection: "row",
                                marginTop: verticalScale(14),
                            }}
                            inputStyles={{
                                textAlign: "center",
                                width: 48,
                                height: 48,
                                borderRadius: 8,
                                fontSize: 22,
                                borderWidth: 1,
                                borderStyle: "solid",
                                borderColor: "rgba(0, 0, 0, 0.28)",
                                marginHorizontal: 4,
                            }}
                        />
                        <TouchableOpacity onPress={onResend}>
                            <Text
                                style={{
                                    color: "#000",
                                    textAlign: "center",
                                    fontSize: 14,
                                    fontFamily: "PoppinsBold",
                                    fontWeight: "500",
                                    lineHeight: 27,
                                    textDecorationLine: "underline",
                                    paddingVertical: 30,
                                }}
                            >
                                Resend Code
                            </Text>
                        </TouchableOpacity>
                        {error && (
                            <Text
                                style={{
                                    width: "80%",
                                    marginVertical: "4%",
                                    color: "#E91B1B",
                                }}
                            >
                                {error}
                            </Text>
                        )}
                        {/* <TouchableOpacity onPress={submitOTP}>
                            <LinearGradient
                                colors={["#F26647", "#E91B1B"]}
                                style={styles.buttonStyle}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            >
                                <Text
                                    style={{
                                        color: "#fff",
                                        fontFamily: "MazzardBold1",
                                        fontSize: fontSize(18),
                                    }}
                                >
                                    Verify
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity> */}
                    </ScrollView>
                </BottomSheet>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    buttonStyle: {
        borderRadius: moderateScale(11),
        width: moderateScale(319),
        height: verticalScale(45),
        justifyContent: "center",
        alignItems: "center",
        marginTop: verticalScale(20),
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.3)",
        // justifyContent: 'center',
        // alignItems: 'center',
    },
    backgroundStyle: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.3)",
    },
    bottomSheetContainer: {
        alignItems: "center",
        paddingTop: "3%",
    },
    circleContainer: {
        width: moderateScale(75),
        height: moderateScale(75),
        borderRadius: moderateScale(150),
        backgroundColor: "rgba(0, 0, 0, 0.05)",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: verticalScale(10),
    },
    textStyle: {
        color: "rgba(26, 28, 31, 0.58)",
        textAlign: "center",
        fontSize: fontSize(13),
        fontFamily: "PoppinsRegular",

        paddingTop: verticalScale(10),
    },
    // Add more styles as needed
});
