import { useMemo, useRef, useState } from "react";
import { View, Text, Modal,StyleSheet } from "react-native";
import Svg, { Path } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import { useDispatch, useSelector } from "react-redux";
import { apiPostRequest } from "../redux/reducers/otpDataReducer";
import { endpoints } from "../api_services/endpoints";
import Clipboard from "expo-clipboard";
import OTPTextInput from "react-native-otp-textinput";
import BottomSheet from "@gorhom/bottom-sheet";
import { TouchableOpacity } from "./TouchableOpacity";
import { fontSize, moderateScale, verticalScale } from "../constants/responsive";
import Toast from "react-native-root-toast";
import messaging from "@react-native-firebase/messaging";

export default function OTPSheet({ number, navigation }) {
    const [isModdal, setModal] = useState(true);
    const [otp, setOtp] = useState("");
    const sheetRef = useRef(null);
    const snapPoints = useMemo(() => ["70%"], []);
    const dispatch = useDispatch();
    const clientAuthData = useSelector(state => state.otpData);
    const [error, setError] = useState("");
    const otpRef = useRef(null);

    async function submitOTP(e) {
        dispatch(
            apiPostRequest({
                endPoint: endpoints.verifyOtp,
                data: {
                    mobileNo: clientAuthData.phoneNumber,
                    countryCode: clientAuthData.countryCode,
                    otp,
                },
                failure: error => {
                    setError(error);
                    // Toast.show(error.split(":")[1].toString(), {
                    //     duration: Toast.durations.LONG,
                    // });
                },
                success: data => {
                    setModal(false);
                    data.data.userSignup &&
                        navigation.navigate("Client Sign Up 1");
                    data.data.userSignup && messaging().requestPermission();
                },
                action: data => {
                    setModal(false);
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

    const handleCellTextChange = async (text, i) => {
        // const clippedText = await Clipboard.getStringAsync();
        const clippedText = "123456";
        if (clippedText.slice(0, 1) === text && clippedText.length === 6 && i === 0) {
            otpRef.current?.setValue(clippedText, true);
        }
    };

    return (
        <Modal statusBarTranslucent={true} visible={true} transparent={true} onRequestClose={()=>setModal(false)}>
            <View style={styles.modalContainer}>
                <BottomSheet ref={sheetRef} snapPoints={snapPoints} backgroundStyle={{ borderRadius: moderateScale(70),}} >
                    <View style={styles.bottomSheetContainer}>
                        <View style={styles.circleContainer}>
                            <Svg width={103} height={103} viewBox="0 0 103 103" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <Path d="M47.208 68.667a4.292 4.292 0 000 8.583h8.584a4.291 4.291 0 100-8.583h-8.584zM38.625 8.583A12.875 12.875 0 0025.75 21.458v60.084a12.875 12.875 0 0012.875 12.875h25.75A12.875 12.875 0 0077.25 81.542V21.458A12.875 12.875 0 0064.375 8.583h-25.75zm-4.292 12.875a4.292 4.292 0 014.292-4.291h25.75a4.292 4.292 0 014.292 4.291v60.084a4.292 4.292 0 01-4.292 4.291h-25.75a4.292 4.292 0 01-4.292-4.291V21.458z" fill="#EC3229" />
                            </Svg>
                        </View>
                        <Text style={styles.textStyle}>Please enter the 6 digit code sent to{"\n"}{"+1 " + number}</Text>
                        <View style={{ paddingTop: verticalScale(10) }}>
                            {/* <OtpInputs handleChange={setOtp} numberOfInputs={6} style={{ flexDirection: "row" }} inputStyles={{ textAlign: "center", width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 7 }} /> */}
                            {/* <OtpInputs2 handleChange={setOtp} numberOfInputs={6} inputStyles={{ textAlign: "center", width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 7 }} /> */}
                            <OTPTextInput ref={otpRef} handleTextChange={setOtp} handleCellTextChange={handleCellTextChange} inputCount={6} textInputStyle={{borderRadius: 10, borderWidth: 4}} />
                        </View>
                        <Text style={{ color: "#000", textAlign: "center", fontSize: 14, fontFamily: "PoppinsBold", fontWeight: '500', lineHeight: 27, textDecorationLine: "underline", paddingVertical: 30 }}>Resend Code</Text>
                        {error && <Text style={{width: '80%', marginVertical: '4%'}}>{error}</Text>}
                        <TouchableOpacity onPress={submitOTP}>
                            <LinearGradient colors={["#F26647", "#E91B1B"]} style={styles.buttonStyle} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                                <Text style={{
                                    color: "#fff",
                                    fontFamily: "MazzardBold1",
                                    fontSize: fontSize(18),
                                }}>Verify</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </BottomSheet>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    buttonStyle:{ borderRadius: moderateScale(11), width: moderateScale(319), height: verticalScale(45), justifyContent: "center", alignItems: "center" },
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        // justifyContent: 'center',
        // alignItems: 'center',
    },
    backgroundStyle: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    bottomSheetContainer: {
        alignItems: 'center',
        paddingTop: '3%',
    },
    circleContainer: {
        width: moderateScale(150),
        height: moderateScale(150),
        borderRadius: moderateScale(150),
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textStyle: {
        color: 'rgba(26, 28, 31, 0.58)',
        textAlign: 'center',
        fontSize: fontSize(13),
        fontFamily: 'PoppinsRegular',

        paddingTop: verticalScale(10),
    },
    // Add more styles as needed
  });
  
