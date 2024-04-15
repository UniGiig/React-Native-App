// /@ts-check
import React, { useState, useRef, useMemo, useEffect } from "react";
import {
    View,
    Text,
    Image,
    TextInput,
    Pressable,
    Dimensions,
    Keyboard,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    ImageBackground,
} from "react-native";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import Svg, { Path } from "react-native-svg";
import { BlurView } from "expo-blur";
import OtpInputs from "react-native-otp-inputs";
import { useDispatch, useSelector } from "react-redux";
import { endpoints } from "../../api_services/endpoints";
import { boringApiPostRequest } from "../../api_services/apis";
import { apiPostRequest } from "../../redux/reducers/otpDataReducer";
import { moderateScale } from "../../constants/responsive";
import RegexInput from "../../components/Input";
import * as ImagePicker from "expo-image-picker";
import constants from "../../constants/constants";
import { RNS3 } from "react-native-aws3";
import crashlytics from "@react-native-firebase/crashlytics";
import {
    updateProfileInfo,
    updateProfileInfoIfNessacary,
} from "../../redux/reducers/authReducer";
import FastImage from "react-native-fast-image";
import * as ImageManipulator from "expo-image-manipulator";
import TouchableOpacity from "../../components/TouchableOpacity";

export default function SetupScreen({ navigation, route }) {
    const profileInfo = useSelector(state => state.auth.profileInfo) || {};
    const [blurDisplay, setBlurDisplay] = useState(-999999);
    const isValidNumber = useRef(false);
    const [bottomSheetOpen, setBottomSheetOpen] = useState(false);
    const [otp, setOtp] = useState("");
    const [firstName, setFirstName] = useState(profileInfo.firstName);
    const [lastName, setLastName] = useState(profileInfo.lastName);
    const [zipcode, setZipcode] = useState(profileInfo.zipcode);
    const [phone, setPhone] = useState(profileInfo.mobileNo);
    const token = useSelector(state => state.auth.token);
    const [error, setError] = useState(false);
    const [otpError, setOtpError] = useState(false);
    const [imageLoader, setImageLoader] = useState(false);
    const [profileImageUri, setProfileImageUri] = useState(null);
    const [profileImage, setProfileImage] = useState(null);
    const [lastClickTime, setLastClickTime] = useState(new Date().getTime());

    const dateRef = useRef(new Date());
    const dispatch = useDispatch();

    const handleOTPChange = async value => {
        setOtp(value);
        if (value.length === 6) {
            Keyboard.dismiss();
            await submitOTP(value);
        }
    };

    const tokenData = useSelector(state => state.auth.tokenData);
    const reduxProfilePic = useSelector(
        state => state.auth.profileInfo?.profilePicture
    );

    async function submitOTP(e) {
        boringApiPostRequest({
            endPoint: endpoints.auth.student.studentSetupOtp,
            token,
            data: {
                countryCode: "1",
                mobileNo: String(phone),
                otp: e,
            },
            success: () => {
                navigation.navigate("Set Up 2", route.params);
            },
            failure: setOtpError,
        });
    }

    const sheetRef = useRef(null);
    const snapPoints = useMemo(() => ["82%", "91%"], []);

    Keyboard.addListener("keyboardDidShow", () => {
        if (bottomSheetOpen) {
            sheetRef.current?.snapToIndex(1);
        }
    });

    Keyboard.addListener("keyboardDidHide", () => {
        if (bottomSheetOpen) {
            sheetRef.current?.snapToIndex(0);
        }
    });

    function onBottomSheetChange(index) {
        if (index > -1) {
            setBottomSheetOpen(true);
            setBlurDisplay(999999);
        } else {
            setBottomSheetOpen(false);
            setBlurDisplay(-999999);
        }
    }

    async function handleNext(e) {
        Keyboard.dismiss();
        boringApiPostRequest({
            endPoint: endpoints.auth.student.studentSetup,
            token,
            data: {
                firstName,
                lastName,
                countryCode: "1",
                mobileNo: String(phone),
                zipcode: String(zipcode),
            },
            success: () => {
                setBottomSheetOpen(true);
                sheetRef.current?.snapToIndex(0);
                setBlurDisplay(999999);
            },
            failure: setError,
        });
    }

    async function resendOTP(e) {
        boringApiPostRequest({
            endPoint: endpoints.auth.student.studentSetup,
            token,
            data: {
                firstName,
                lastName,
                countryCode: "1",
                mobileNo: String(phone),
                zipcode: String(zipcode),
            },
            success: () => {},
            failure: setError,
        });
    }

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.1,
        });

        if (!result?.assets?.length) {
            return;
        }
        const originalUri = result.assets[0].uri;

        const compressedImage = await ImageManipulator.manipulateAsync(
            originalUri,
            [{ resize: { width: 800 } }],
            { compress: 0.1 }
        );
        setProfileImageUri({ uri: compressedImage.uri });
        crashlytics().log("Image upload request: " + JSON.stringify(result));

        const modifiedImage = {
            uri: compressedImage.uri,
            name: tokenData._id + ".png",
            type: "image/png",
        };
        const response = await RNS3.put(
            modifiedImage,
            constants.aws_s3_options
        );
        crashlytics().log("Image upload response: " + JSON.stringify(response));
        if (response.status !== 201) {
            throw new Error("Failed to upload image to S3");
        }

        dispatch(
            apiPostRequest({
                endPoint: endpoints.shared.uploadProfilePic,
                data: {
                    profilePicURL: response.body.postResponse.location,
                },
                action: updateProfileInfo,
                success: () => {
                    setTmpState(tmpState + 1);
                    dateRef.current = new Date();
                },
                overrideFunc: true,
            })
        );
    };

    const onResend = () => {
        var delta = new Date().getTime() - lastClickTime;
        if (delta < 5000) {
            return;
        }
        setLastClickTime(new Date().getTime());
        resendOTP();
    };

    useEffect(() => {
        const fetchAndCompressImage = async () => {
            try {
                setImageLoader(true);
                const compressedImage = await ImageManipulator.manipulateAsync(
                    reduxProfilePic,
                    [{ resize: { width: 500 } }],
                    { compress: 0.1 }
                );
                setProfileImage({ uri: compressedImage.uri });
            } catch (error) {
                console.error("Error fetching or compressing image:", error);
            } finally {
                setImageLoader(false);
            }
        };

        if (reduxProfilePic) {
            fetchAndCompressImage();
        }
    }, [reduxProfilePic]);

    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            setProfileImageUri("");
            dispatch(updateProfileInfoIfNessacary);
            dispatch(updateProfileInfo);
        });
        return unsubscribe;
    }, []);

    const imageUrl = profileImageUri
        ? profileImageUri
        : reduxProfilePic
        ? profileImage
        : require("../../../assets/white_user.png");

    return (
        <>
            <ScrollView
                style={{ zIndex: 999999 }}
                contentContainerStyle={{
                    alignItems: "center",
                    justifyContent: "center",
                }}
                keyboardDismissMode="interactive"
                keyboardShouldPersistTaps="handled"
                automaticallyAdjustKeyboardInsets={true}
            >
                <Text
                    style={{
                        color: "#263238",
                        fontSize: 25,
                        fontWeight: "600",
                        lineHeight: 34,
                        letterSpacing: 0.25,
                        paddingTop: 40,
                    }}
                >
                    Setup Profile
                </Text>
                <Text
                    style={{
                        color: "rgba(26,28,31,0.58)",
                        fontSize: 13,
                        fontWeight: "400",
                        lineHeight: 27,
                    }}
                >
                    This information needs to be accurate
                </Text>

                <View style={{ justifyContent: "center" }}>
                    <Pressable onPress={pickImage}>
                        <ImageBackground
                            style={{
                                alignSelf: "center",
                                marginTop: "10%",
                                width: moderateScale(140),
                                height: moderateScale(140),
                            }}
                            imageStyle={{
                                borderRadius: moderateScale(140) / 2,
                            }}
                            onLoadStart={() => setImageLoader(true)}
                            onLoadEnd={() => setImageLoader(false)}
                            source={imageUrl}
                        >
                            {imageLoader && (
                                <View
                                    style={{
                                        alignSelf: "center",
                                        width: moderateScale(140),
                                        height: moderateScale(140),
                                        borderRadius: moderateScale(140) / 2,
                                        backgroundColor: "rgba(0, 0, 0, 0.2)",
                                        justifyContent: "center",
                                    }}
                                >
                                    <ActivityIndicator
                                        size={"small"}
                                        color={"#fff"}
                                    />
                                </View>
                            )}
                        </ImageBackground>

                        <FastImage
                            style={{
                                position: "relative",
                                alignSelf: "center",
                                bottom: 40,
                                right: -45,
                                width: moderateScale(40),
                                height: moderateScale(40),
                            }}
                            source={require("../../../assets/flat-color-icons_plus.png")}
                        />
                    </Pressable>
                </View>

                <TextInput
                    style={styles.textInput}
                    placeholder="Legal First Name"
                    placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                    value={firstName}
                    onChangeText={setFirstName}
                    autoComplete="given-name"
                    autoFocus={true}
                />
                <TextInput
                    style={styles.textInput}
                    placeholder="Legal Last Name"
                    placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                    value={lastName}
                    onChangeText={setLastName}
                    autoComplete="family-name"
                />

                <TextInput
                    style={styles.textInput}
                    placeholder="Zipcode"
                    placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                    value={zipcode}
                    onChangeText={setZipcode}
                    autoComplete="postal-code"
                    inputMode="numeric"
                />

                <RegexInput
                    style={styles.textInput}
                    keyboardType="phone-pad"
                    placeholder="Phone Number"
                    placeholderTextColor="#858585"
                    autoComplete="tel"
                    value={phone}
                    onChangeText={text => {
                        setPhone(text.replace(/\D/g, ""));
                        if (text.replace(/\D/g, "")?.length >= 10) {
                            Keyboard.dismiss();
                        }
                    }}
                    onValidation={value => (isValidNumber.current = value)}
                    pattern="[0-9]{6,16}"
                />

                {error && <Text style={{ color: "#E91B1B" }}>{error}</Text>}

                <Pressable
                    style={{
                        width: "80%",
                        height: 58,
                        backgroundColor: "#F26647",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 11,
                        marginTop: 15,
                        marginBottom: 25,
                    }}
                    onPress={handleNext}
                    // onPress={navigation.navigate("Set Up 2", route.params)}
                >
                    <Text
                        style={{
                            fontSize: 22,
                            alignSelf: "center",
                            color: "#FFFFFF",
                            fontFamily: "Poppins",
                            fontWeight: "bold",
                        }}
                    >
                        Next
                    </Text>
                </Pressable>
            </ScrollView>
            {/* {bottomSheetOpen && ( */}
            <BlurView
                intensity={5}
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                    zIndex: blurDisplay,
                    backgroundColor: bottomSheetOpen
                        ? "rgba(0, 0, 0, 0.6)"
                        : "rgba(0, 0, 0, 0)",
                }}
            >
                <BottomSheet
                    ref={sheetRef}
                    snapPoints={snapPoints}
                    index={-1}
                    onChange={onBottomSheetChange}
                >
                    <BottomSheetView
                        style={{
                            width: Dimensions.get("window").width,
                            borderRadius: 40,
                            backgroundColor: "#FFF",
                            alignItems: "center",
                            paddingTop: "4%",
                        }}
                    >
                        <View
                            style={{
                                width: moderateScale(75),
                                height: moderateScale(75),
                                borderRadius: moderateScale(75) / 2,
                                backgroundColor: "rgba(0, 0, 0, 0.05)",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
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
                        <Text
                            style={{
                                color: "rgba(26, 28, 31, 0.58)",
                                textAlign: "center",
                                fontSize: 17,
                                lineHeight: 27,
                                paddingTop: 30,
                            }}
                        >
                            Please enter the 6 digit code sent to{"\n"}
                            {phone}
                        </Text>
                        <View
                            style={{
                                flexDirection: "row",
                                paddingTop: 30,
                                width: "8%0",
                            }}
                        >
                            <OtpInputs
                                handleChange={handleOTPChange}
                                numberOfInputs={6}
                                style={{ flexDirection: "row" }}
                                inputStyles={{
                                    textAlign: "center",
                                    width: 48,
                                    height: 48,
                                    fontSize: 18,
                                    borderRadius: 8,
                                    borderWidth: 1,
                                    borderStyle: "solid",
                                    borderColor: "rgba(0, 0, 0, 0.28)",
                                    marginRight: 7,
                                }}
                            />
                        </View>
                        <TouchableOpacity onPress={onResend}>
                            <Text
                                style={{
                                    color: "#000",
                                    textAlign: "center",
                                    fontSize: 14,
                                    fontWeight: "500",
                                    lineHeight: 27,
                                    textDecorationLine: "underline",
                                    paddingTop: 30,
                                    paddingBottom: 30,
                                }}
                            >
                                Resend Code
                            </Text>
                        </TouchableOpacity>
                        {/* <TouchableOpacity onPress={submitOTP}>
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
                                <Svg
                                    width={50}
                                    height={19}
                                    viewBox="0 0 50 19"
                                    fill="none"
                                >
                                    <Path
                                        d="M7.895 14H5.933L.623 1.4H3.16l3.762 9.144L10.667 1.4h2.538L7.895 14zm14.377-3.852h-7.434c.168.612.498 1.11.99 1.494a2.862 2.862 0 001.746.558c.924 0 1.656-.33 2.196-.99l2.178.63a4.637 4.637 0 01-1.818 1.782c-.768.432-1.62.648-2.556.648-1.44 0-2.646-.468-3.618-1.404-.96-.96-1.44-2.142-1.44-3.546 0-1.416.468-2.592 1.404-3.528.948-.948 2.118-1.422 3.51-1.422s2.556.474 3.492 1.422c.948.948 1.422 2.124 1.422 3.528 0 .228-.024.504-.072.828zm-7.416-1.746h5.166a2.729 2.729 0 00-.99-1.422 2.66 2.66 0 00-1.638-.54c-.588 0-1.116.18-1.584.54-.468.36-.786.834-.954 1.422zM25.972 4.64v1.152c.648-.948 1.674-1.422 3.078-1.422v2.502a2.259 2.259 0 00-.918-.198c-.624 0-1.14.21-1.548.63-.408.408-.612.924-.612 1.548V14h-2.25V4.64h2.25zM32.528 14h-2.25V4.64h2.25V14zM31.394 3.812c-.408 0-.75-.138-1.026-.414a1.427 1.427 0 01-.396-1.026c0-.408.132-.744.396-1.008A1.393 1.393 0 0131.394.95c.408 0 .75.138 1.026.414.276.264.414.6.414 1.008 0 .408-.138.75-.414 1.026-.264.276-.606.414-1.026.414zm5.948-.036v.864h2.232v1.944h-2.232V14h-2.25V6.584H33.67V4.64h1.422V3.47c0-.852.306-1.56.918-2.124C36.646.782 37.414.5 38.314.5h1.26v2.142h-1.098c-.324 0-.594.108-.81.324a1.099 1.099 0 00-.324.81zm5.898 10.692l.252-.648-3.6-9.18h2.322l2.395 6.318 2.447-6.318h2.323l-4.23 10.584c-.397.984-.919 1.698-1.566 2.142-.648.456-1.489.684-2.52.684h-.36v-2.142h.36c1.067 0 1.793-.48 2.177-1.44z"
                                        fill="#fff"
                                    />
                                </Svg>
                            </LinearGradient>
                        </TouchableOpacity> */}
                    </BottomSheetView>
                </BottomSheet>
            </BlurView>
            {/* )} */}
        </>
    );
}

const styles = StyleSheet.create({
    textInput: {
        width: "80%",
        height: "8.8%",
        borderRadius: 9,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(0, 0, 0, 0.22)",
        marginTop: 15,
        paddingLeft: 15,
        paddingTop: 10,
        paddingBottom: 10,
    },
});
