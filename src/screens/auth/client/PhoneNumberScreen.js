import { useRef, useState } from "react";
import {
    Text,
    Image,
    Pressable,
    KeyboardAvoidingView,
    ScrollView,
    StyleSheet,
    Keyboard,
    ActivityIndicator,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import { useDispatch } from "react-redux";
import {
    apiPostRequest,
    enterPhone,
} from "../../../redux/reducers/otpDataReducer";
import OTPSheet from "../../../components/OTPSheet";
import { endpoints } from "../../../api_services/endpoints";
import Toast from "react-native-root-toast";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { moderateScale, verticalScale } from "../../../constants/responsive";
import RegexInput from "../../../components/Input";
import messaging from "@react-native-firebase/messaging";
import * as Application from "expo-application";

export default function PhoneNumberScreen({ navigation }) {
    const isValidNumber = useRef(false);
    const dispatch = useDispatch();
    const [otpScreen, setOtpScreen] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [isModal, setModal] = useState(true);
    const [tempData, setTempData] = useState({});
    const [isLoading, setLoading] = useState(false);

    const loginRequest = async () => {
        if (!phoneNumber) {
            Toast.show("Please enter your mobile number", {
                duration: 5000,
            });
        } else if (!isValidNumber) {
            Toast.show("Please enter a valid Phone Number", {
                duration: 5000,
            });
            return;
        } else {
            var tempPhone = phoneNumber;
            if (tempPhone.charAt(0) === "1") {
                tempPhone = tempPhone.slice(1);
            }
            setPhoneNumber(tempPhone);
            const data = {
                countryCode: "1",
                phoneNumber: tempPhone,
            };
            setLoading(true);
            dispatch(
                apiPostRequest({
                    endPoint: endpoints.clientAuth,
                    data: {
                        countryCode: "1",
                        mobileNo: tempPhone,
                        deviceToken: await messaging().getToken(),
                        deviceId:
                            Application.androidId ||
                            (await Application.getIosIdForVendorAsync()),
                    },
                    failure: error => {
                        setLoading(false);
                        // Toast.show(error, {
                        //     duration: Toast.durations.LONG,
                        // });
                        // Alert.alert(error)
                        // commonToast.showToast(error.split(":")[1].toString())
                    },
                    success,
                    action: enterPhone(data),
                })
            );
        }
    };
    async function success(res) {
        setLoading(false);
        // alert(JSON.stringify(res.data))
        let tempData = res.data;
        tempData.isClient = true;
        setTempData(tempData);
        try {
            // await AsyncStorage.setItem("UserInfo", JSON.stringify(tempData));
            setOtpScreen(true);
            setModal(true);
        } catch (e) {
            // saving error
        }
    }

    return (
        <>
            <ScrollView
                keyboardShouldPersistTaps="handled"
                style={styles.scrollView}
            >
                <KeyboardAvoidingView
                    behavior="padding"
                    enabled
                    style={styles.keyboardAvoidingView}
                >
                    <Image
                        resizeMode="contain"
                        source={require("../../../../assets/app_logo_small.png")}
                        style={styles.logoImage}
                    />
                    <RegexInput
                        style={styles.textInput}
                        keyboardType="phone-pad"
                        placeholder="Enter number here"
                        placeholderTextColor="#858585"
                        autoComplete="tel"
                        value={phoneNumber}
                        onChangeText={text => {
                            setPhoneNumber(text.replace(/\D/g, ""));
                            if (text?.length >= 10) {
                                Keyboard.dismiss();
                            }
                        }}
                        onValidation={value => (isValidNumber.current = value)}
                        pattern="[0-9]{6,16}"
                    />
                    <Text
                        style={{
                            color: "rgba(0, 0, 0, 0.62)",
                            fontSize: 12,
                            fontFamily: "Poppins",
                            fontStyle: "normal",
                            fontWeight: "400",
                            lineHeight: 18,
                            paddingLeft: 30,
                            paddingRight: 30,
                            marginBottom: 20,
                        }}
                    >
                        By continuing, you confirm that you are authorized to
                        use this phone number and agree to receive text
                        messages. Carrier fees may apply.
                    </Text>
                    <Pressable
                        style={styles.continueButton}
                        onPress={loginRequest}
                        disabled={isLoading}
                    >
                        <LinearGradient
                            colors={["#F26647", "#E91B1B"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.continueButton}
                        >
                            {isLoading ? (
                                <ActivityIndicator />
                            ) : (
                                <Svg
                                    width={78}
                                    height={15}
                                    viewBox="0 0 78 15"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <Svg
                                        width={78}
                                        height={15}
                                        viewBox="0 0 78 15"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <Path
                                            d="M6.74 1.13c1.308 0 2.484.324 3.528.972a6.097 6.097 0 012.358 2.574l-2.34.882a3.852 3.852 0 00-1.476-1.53 3.872 3.872 0 00-2.07-.576c-1.152 0-2.118.408-2.898 1.224C3.074 5.48 2.69 6.488 2.69 7.7s.384 2.22 1.152 3.024c.768.804 1.734 1.206 2.898 1.206.756 0 1.446-.186 2.07-.558a3.852 3.852 0 001.476-1.53l2.34.882c-.516 1.08-1.302 1.944-2.358 2.592-1.056.636-2.232.954-3.528.954-1.86 0-3.426-.624-4.698-1.872C.794 11.126.17 9.56.17 7.7c0-1.872.624-3.432 1.872-4.68 1.26-1.26 2.826-1.89 4.698-1.89zm8.332 11.736c-.936-.948-1.404-2.13-1.404-3.546s.468-2.592 1.404-3.528c.948-.948 2.13-1.422 3.546-1.422s2.598.474 3.546 1.422c.948.936 1.422 2.112 1.422 3.528s-.474 2.598-1.422 3.546c-.96.936-2.142 1.404-3.546 1.404s-2.586-.468-3.546-1.404zm3.546-6.246c-.744 0-1.368.258-1.872.774s-.756 1.158-.756 1.926.252 1.41.756 1.926 1.128.774 1.872.774c.744 0 1.368-.258 1.872-.774s.756-1.158.756-1.926-.252-1.41-.756-1.926-1.128-.774-1.872-.774zM25.137 14V4.64h2.25v1.134c.684-.936 1.62-1.404 2.808-1.404 1.056 0 1.932.348 2.628 1.044.708.708 1.062 1.578 1.062 2.61V14h-2.25V8.654c0-.612-.204-1.122-.612-1.53-.396-.408-.894-.612-1.494-.612-.612 0-1.122.204-1.53.612-.408.408-.612.918-.612 1.53V14h-2.25zm9.878-7.398V4.64h1.332V2.804h2.25V4.64h2.322v1.962h-2.322v4.122c0 .324.108.594.324.81.216.216.492.324.828.324h1.17V14h-1.386c-.888 0-1.644-.282-2.268-.846-.612-.564-.918-1.266-.918-2.106V6.602h-1.332zM44.56 14h-2.25V4.64h2.25V14zM43.426 3.812c-.408 0-.75-.138-1.026-.414a1.427 1.427 0 01-.396-1.026c0-.408.132-.744.396-1.008A1.393 1.393 0 0143.426.95c.408 0 .75.138 1.026.414.276.264.414.6.414 1.008 0 .408-.138.75-.414 1.026-.264.276-.606.414-1.026.414zM46.476 14V4.64h2.25v1.134c.684-.936 1.62-1.404 2.809-1.404 1.056 0 1.932.348 2.628 1.044.708.708 1.062 1.578 1.062 2.61V14h-2.25V8.654c0-.612-.205-1.122-.613-1.53-.395-.408-.894-.612-1.494-.612-.611 0-1.122.204-1.53.612-.407.408-.611.918-.611 1.53V14h-2.25zm10.495-3.384V4.64h2.25v5.328c0 .612.198 1.128.594 1.548.408.408.918.612 1.53.612.6 0 1.104-.204 1.512-.612.408-.42.612-.936.612-1.548V4.64h2.25V14h-2.25v-1.134c-.684.936-1.62 1.404-2.808 1.404-1.068 0-1.95-.348-2.646-1.044-.696-.696-1.044-1.566-1.044-2.61zm20.066-.468h-7.434c.168.612.498 1.11.99 1.494a2.862 2.862 0 001.746.558c.924 0 1.656-.33 2.196-.99l2.178.63a4.637 4.637 0 01-1.818 1.782c-.768.432-1.62.648-2.556.648-1.44 0-2.646-.468-3.618-1.404-.96-.96-1.44-2.142-1.44-3.546 0-1.416.468-2.592 1.404-3.528.948-.948 2.118-1.422 3.51-1.422s2.556.474 3.492 1.422c.948.948 1.422 2.124 1.422 3.528 0 .228-.024.504-.072.828zM69.62 8.402h5.166a2.729 2.729 0 00-.99-1.422 2.66 2.66 0 00-1.638-.54c-.588 0-1.116.18-1.584.54-.468.36-.786.834-.954 1.422z"
                                            fill="#fff"
                                        />
                                    </Svg>
                                </Svg>
                            )}
                        </LinearGradient>
                    </Pressable>
                </KeyboardAvoidingView>
            </ScrollView>
            {otpScreen && (
                <OTPSheet
                    navigation={navigation}
                    number={phoneNumber}
                    isModal={isModal}
                    setModal={setModal}
                    tempData={tempData}
                    sendOTP={loginRequest}
                />
            )}
        </>
    );
}

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
        backgroundColor: "white",
    },
    keyboardAvoidingView: {
        alignItems: "center",
        marginLeft: "auto",
        marginRight: "auto",
        flex: 1,
    },
    logoImage: {
        width: moderateScale(145),
        height: verticalScale(145),
        marginTop: verticalScale(30),
    },
    svgImage: {
        width: moderateScale(275),
        height: verticalScale(24),
        marginBottom: verticalScale(10),
    },
    textInput: {
        borderRadius: 9,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(0, 0, 0, 0.24)",
        width: 319,
        height: 58.748,
        paddingLeft: 20,
        marginBottom: 20,
    },
    disclaimerText: {
        color: "rgba(0, 0, 0, 0.62)",
        fontSize: 12,
        fontFamily: "Poppins",
        fontWeight: "normal",
        lineHeight: 18,
        paddingLeft: 30,
        paddingRight: 30,
        marginBottom: 20,
    },
    errorText: {
        color: "rgba(0, 0, 0, 0.62)",
        fontSize: 14,
        fontFamily: "Poppins",
        fontWeight: "normal",
        lineHeight: 18,
        paddingLeft: 30,
        paddingRight: 30,
        marginBottom: 20,
    },
    continueButton: {
        borderRadius: 11,
        backgroundColor: "linear-gradient(122deg,  0%,  100%)",
        width: 319,
        height: 58.748,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 15,
    },
});
