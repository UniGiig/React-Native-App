import { useCallback, useMemo, useRef, useState } from "react";
import { View, Text, Keyboard } from "react-native";
import Svg, { Path, Defs, Stop } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import { Dimensions } from "react-native";
import OTPInputView from "./OTPInputBottomSheet";
import { useDispatch, useSelector } from "react-redux";
import { apiPostRequest } from "../redux/reducers/otpDataReducer";
import { endpoints } from "../api_services/endpoints";
import { login } from "../redux/reducers/authReducer";
import { BlurView } from "expo-blur";
import OtpInputs from "react-native-otp-inputs";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import TouchableOpacity from "./TouchableOpacity";
import { moderateScale, verticalScale } from "../constants/responsive";

export default function OTPSheet({ number, navigation }) {
    // const [blurDisplay, setBlurDisplay] = useState(-999999);
    const [otp, setOtp] = useState("");
    const sheetRef = useRef(null);
    const snapPoints = useMemo(() => ["80%", "95%"], []);
    const dispatch = useDispatch();
    const clientAuthData = useSelector(state => state.otpData);
    const [error, setError] = useState("");

    Keyboard.addListener("keyboardDidShow", () => {
        sheetRef.current?.snapToIndex(1);
    });

    Keyboard.addListener("keyboardDidHide", () => {
        sheetRef.current?.snapToIndex(0);
    });

    async function submitOTP(e) {
        dispatch(apiPostRequest({
            endPoint: endpoints.verifyOtp,
            data: {
                mobileNo: clientAuthData.phoneNumber,
                countryCode: clientAuthData.countryCode,
                otp
            },
            failure: setError,
            success: data => {
  
                data.data.userSignup && navigation.navigate("Client Sign Up 1")
            },
            action: data => {
                if (!data.data.userSignup) {
                    return login({isClient: true})
                } else {
                    return null
                }
            }
        }))
    }

    return (
        <>
        {/* // <BlurView intensity={5} style={{zIndex: blurDisplay, backgroundColor: "rgba(0, 0, 0, 0.5)", flex: 1}}>  */}
            <BottomSheet ref={sheetRef} snapPoints={snapPoints}>
                <BottomSheetView>
                    <View style={{width: Dimensions.get("window").widths, height: verticalScale(650), borderRadius: moderateScale(40), backgroundColor: "#FFF", alignItems: "center", paddingTop: 40,borderWidth:3,borderColor:"gray"}}>
                        <View style={{width: verticalScale(191), height: 191, borderRadius: 191, backgroundColor: "rgba(0, 0, 0, 0.05)", justifyContent: "center", alignItems: "center"}}>
                            <View>
                                <Svg width={103} height={103} viewBox="0 0 103 103" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <Path d="M47.208 68.667a4.292 4.292 0 000 8.583h8.584a4.291 4.291 0 100-8.583h-8.584zM38.625 8.583A12.875 12.875 0 0025.75 21.458v60.084a12.875 12.875 0 0012.875 12.875h25.75A12.875 12.875 0 0077.25 81.542V21.458A12.875 12.875 0 0064.375 8.583h-25.75zm-4.292 12.875a4.292 4.292 0 014.292-4.291h25.75a4.292 4.292 0 014.292 4.291v60.084a4.292 4.292 0 01-4.292 4.291h-25.75a4.292 4.292 0 01-4.292-4.291V21.458z" fill="#EC3229" />
                                </Svg>
                            </View>
                        </View>
                        {/* <Text style={{ color: "rgba(26, 28, 31, 0.58)", textAlign: "center", fontSize: 17, fontFamily: "PoppinsRegular", lineHeight: 27, paddingTop: 30}}>Please enter the 6 digit code sent to{"\n"}{"+" + phoneNumberInput.current?.getCallingCode().toString() + (phoneNumber.match(/\d/g) ? phoneNumber.match(/\d/g).join("") : "")}</Text> */}
                        <Text style={{ color: "rgba(26, 28, 31, 0.58)", textAlign: "center", fontSize: 17, fontFamily: "PoppinsRegular", lineHeight: 27, paddingTop: 30}}>Please enter the 6 digit code sent to{"\n"}{"+" + number}</Text>
                        <View style={{ flexDirection: "row", paddingTop: 30 }}>
                            <OtpInputs handleChange={setOtp} bottomSheet={sheetRef} numberOfInputs={6} style={{flexDirection: "row"}} inputStyles={{textAlign: "center", width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 7}} />
                        </View>
                        <Text style={{color: "#000", textAlign: "center", fontSize: 14, fontFamily: "PoppinsBold", fontWeight: 500, lineHeight: 27, textDecorationLine: "underline", paddingTop: 30, paddingBottom: 30}}>Resend Code</Text>
                        {error && <Text>{error}</Text>}
                        <TouchableOpacity onPress={submitOTP}>
                            <LinearGradient colors={["#F26647", "#E91B1B"]} style={{borderRadius: 11, width: 319, height: 58.748, justifyContent: "center", alignItems: "center"}} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                                <Svg width={50} height={19} viewBox="0 0 50 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <Path d="M7.895 14H5.933L.623 1.4H3.16l3.762 9.144L10.667 1.4h2.538L7.895 14zm14.377-3.852h-7.434c.168.612.498 1.11.99 1.494a2.862 2.862 0 001.746.558c.924 0 1.656-.33 2.196-.99l2.178.63a4.637 4.637 0 01-1.818 1.782c-.768.432-1.62.648-2.556.648-1.44 0-2.646-.468-3.618-1.404-.96-.96-1.44-2.142-1.44-3.546 0-1.416.468-2.592 1.404-3.528.948-.948 2.118-1.422 3.51-1.422s2.556.474 3.492 1.422c.948.948 1.422 2.124 1.422 3.528 0 .228-.024.504-.072.828zm-7.416-1.746h5.166a2.729 2.729 0 00-.99-1.422 2.66 2.66 0 00-1.638-.54c-.588 0-1.116.18-1.584.54-.468.36-.786.834-.954 1.422zM25.972 4.64v1.152c.648-.948 1.674-1.422 3.078-1.422v2.502a2.259 2.259 0 00-.918-.198c-.624 0-1.14.21-1.548.63-.408.408-.612.924-.612 1.548V14h-2.25V4.64h2.25zM32.528 14h-2.25V4.64h2.25V14zM31.394 3.812c-.408 0-.75-.138-1.026-.414a1.427 1.427 0 01-.396-1.026c0-.408.132-.744.396-1.008A1.393 1.393 0 0131.394.95c.408 0 .75.138 1.026.414.276.264.414.6.414 1.008 0 .408-.138.75-.414 1.026-.264.276-.606.414-1.026.414zm5.948-.036v.864h2.232v1.944h-2.232V14h-2.25V6.584H33.67V4.64h1.422V3.47c0-.852.306-1.56.918-2.124C36.646.782 37.414.5 38.314.5h1.26v2.142h-1.098c-.324 0-.594.108-.81.324a1.099 1.099 0 00-.324.81zm5.898 10.692l.252-.648-3.6-9.18h2.322l2.395 6.318 2.447-6.318h2.323l-4.23 10.584c-.397.984-.919 1.698-1.566 2.142-.648.456-1.489.684-2.52.684h-.36v-2.142h.36c1.067 0 1.793-.48 2.177-1.44z" fill="#fff" />
                                </Svg>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </BottomSheetView>
            </BottomSheet>
        {/* // </BlurView> */}
        </>
    );
}

/*
import { useCallback, useMemo, useRef, useState } from "react";
import { View, Text } from "react-native";
import Svg, { Path } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import { Dimensions } from "react-native";
import BottomSheet from "@gorhom/bottom-sheet";
import OTPInputView from "./OTPInputBottomSheet";
import { useDispatch, useSelector } from "react-redux";
import { apiPostRequest } from "../redux/reducers/otpDataReducer";
import { endpoints } from "../api_services/endpoints";
import { login } from "../redux/reducers/authReducer";

export default function OTPSheet({ number, navigation }) {
    const snapPoints = useMemo(() => ["100%"], []);
    const clientAuthData = useSelector(state => state.otpData)
    const dispatch = useDispatch()
    const [error, setError] = useState(false)

    return (
        <BottomSheet
            style={{
                alignItems: "center",
                alignContent: 'center',
            }}
            backgroundStyle={{
                width: Dimensions.get("window").widths,
                borderRadius: '40'
            }}
            snapPoints={snapPoints}
        >
            <View
                style={{
                    width: 191,
                    height: 191,
                    borderRadius: 191,
                    backgroundColor: "rgba(0, 0, 0, 0.05)",
                    justifyContent: "center",
                    alignItems: "center",
                    alignSelf: 'center'
                }}
            >
                <View>
                    <Svg
                        width={103}
                        height={103}
                        viewBox="0 0 103 103"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <Path
                            d="M47.208 68.667a4.292 4.292 0 000 8.583h8.584a4.291 4.291 0 100-8.583h-8.584zM38.625 8.583A12.875 12.875 0 0025.75 21.458v60.084a12.875 12.875 0 0012.875 12.875h25.75A12.875 12.875 0 0077.25 81.542V21.458A12.875 12.875 0 0064.375 8.583h-25.75zm-4.292 12.875a4.292 4.292 0 014.292-4.291h25.75a4.292 4.292 0 014.292 4.291v60.084a4.292 4.292 0 01-4.292 4.291h-25.75a4.292 4.292 0 01-4.292-4.291V21.458z"
                            fill="#EC3229"
                        />
                    </Svg>
                </View>
            </View>
            <Text
                style={{
                    color: "rgba(26, 28, 31, 0.58)",
                    textAlign: "center",
                    fontSize: 17,
                    fontFamily: "Poppins",
                    lineHeight: 27,
                    paddingTop: 30,
                }}
            >
                Please enter the 6 digit code sent to{"\n"}{number}
            </Text>
            {error && <Text>{error}</Text>}
            <OTPInputView
                pinCount={6}
                onCodeFilled={code => {
                    dispatch(apiPostRequest({
                        endPoint: endpoints.verifyOtp,
                        data: {
                            mobileNo: clientAuthData.phoneNumber,
                            countryCode: clientAuthData.countryCode,
                            otp: code
                        },
                        failure: setError,
                        success: data => {
                            data.data.userSignup && navigation.navigate("Sign Up 1")
                        },
                        action: data => {
                            if (!data.data.userSignup) {
                                return login({isClient: true})
                            } else {
                                return null
                            }
                        }
                    }))
                }}
            />
            <View style={{ flexDirection: "row", paddingTop: 30 }}>
                <View
                    style={{
                        width: 46,
                        height: 49,
                        borderRadius: 9,
                        borderWidth: 1,
                        borderStyle: "solid",
                        borderColor: "rgba(0, 0, 0, 0.28)",
                        marginRight: 10,
                    }}
                ></View>
                <View
                    style={{
                        width: 46,
                        height: 49,
                        borderRadius: 9,
                        borderWidth: 1,
                        borderStyle: "solid",
                        borderColor: "rgba(0, 0, 0, 0.28)",
                        marginRight: 10,
                    }}
                ></View>
                <View
                    style={{
                        width: 46,
                        height: 49,
                        borderRadius: 9,
                        borderWidth: 1,
                        borderStyle: "solid",
                        borderColor: "rgba(0, 0, 0, 0.28)",
                        marginRight: 10,
                    }}
                ></View>
                <View
                    style={{
                        width: 46,
                        height: 49,
                        borderRadius: 9,
                        borderWidth: 1,
                        borderStyle: "solid",
                        borderColor: "rgba(0, 0, 0, 0.28)",
                        marginRight: 10,
                    }}
                ></View>
                <View
                    style={{
                        width: 46,
                        height: 49,
                        borderRadius: 9,
                        borderWidth: 1,
                        borderStyle: "solid",
                        borderColor: "rgba(0, 0, 0, 0.28)",
                        marginRight: 10,
                    }}
                ></View>
                <View
                    style={{
                        width: 46,
                        height: 49,
                        borderRadius: 9,
                        borderWidth: 1,
                        borderStyle: "solid",
                        borderColor: "rgba(0, 0, 0, 0.28)",
                        marginRight: 10,
                    }}
                ></View>
            </View>
            <Text
                style={{
                    color: "#000",
                    textAlign: "center",
                    fontSize: 14,
                    fontFamily: "Poppins",
                    fontWeight: 500,
                    lineHeight: 27,
                    textDecorationLine: "underline",
                    paddingTop: 30,
                    paddingBottom: 30,
                }}
            >
                Resend Code
            </Text>
            <LinearGradient
                colors={["#F26647", "#E91B1B"]}
                style={{
                    borderRadius: 11,
                    backgroundColor: "linear-gradient(122deg,  0%,  100%)",
                    width: 319,
                    height: 58.748,
                    flexShrink: 0,
                    justifyContent: "center", //Centered vertically
                    alignItems: "center",
                }}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <Svg
                    width={50}
                    height={19}
                    viewBox="0 0 50 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <Path
                        d="M7.895 14H5.933L.623 1.4H3.16l3.762 9.144L10.667 1.4h2.538L7.895 14zm14.377-3.852h-7.434c.168.612.498 1.11.99 1.494a2.862 2.862 0 001.746.558c.924 0 1.656-.33 2.196-.99l2.178.63a4.637 4.637 0 01-1.818 1.782c-.768.432-1.62.648-2.556.648-1.44 0-2.646-.468-3.618-1.404-.96-.96-1.44-2.142-1.44-3.546 0-1.416.468-2.592 1.404-3.528.948-.948 2.118-1.422 3.51-1.422s2.556.474 3.492 1.422c.948.948 1.422 2.124 1.422 3.528 0 .228-.024.504-.072.828zm-7.416-1.746h5.166a2.729 2.729 0 00-.99-1.422 2.66 2.66 0 00-1.638-.54c-.588 0-1.116.18-1.584.54-.468.36-.786.834-.954 1.422zM25.972 4.64v1.152c.648-.948 1.674-1.422 3.078-1.422v2.502a2.259 2.259 0 00-.918-.198c-.624 0-1.14.21-1.548.63-.408.408-.612.924-.612 1.548V14h-2.25V4.64h2.25zM32.528 14h-2.25V4.64h2.25V14zM31.394 3.812c-.408 0-.75-.138-1.026-.414a1.427 1.427 0 01-.396-1.026c0-.408.132-.744.396-1.008A1.393 1.393 0 0131.394.95c.408 0 .75.138 1.026.414.276.264.414.6.414 1.008 0 .408-.138.75-.414 1.026-.264.276-.606.414-1.026.414zm5.948-.036v.864h2.232v1.944h-2.232V14h-2.25V6.584H33.67V4.64h1.422V3.47c0-.852.306-1.56.918-2.124C36.646.782 37.414.5 38.314.5h1.26v2.142h-1.098c-.324 0-.594.108-.81.324a1.099 1.099 0 00-.324.81zm5.898 10.692l.252-.648-3.6-9.18h2.322l2.395 6.318 2.447-6.318h2.323l-4.23 10.584c-.397.984-.919 1.698-1.566 2.142-.648.456-1.489.684-2.52.684h-.36v-2.142h.36c1.067 0 1.793-.48 2.177-1.44z"
                        fill="#fff"
                    />
                </Svg>
            </LinearGradient>
        </BottomSheet>
    );
}

*/