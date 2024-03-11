import { View, Text, TextInput, StyleSheet, Pressable, ActivityIndicator } from "react-native";
import React, { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import RegexInput from "../../../components/Input";
import constants from "../../../constants/constants";
import Svg, {
    Path,
    Defs,
    Stop,
    LinearGradient as SvgLinearGradient,
} from "react-native-svg";
import { endpoints } from "../../../api_services/endpoints";
import { apiPostRequest } from "../../../redux/reducers/otpDataReducer";
import { ResetPasswordOTPSheet } from "../../../components/ResetPasswordOTPSheet";
import { useDispatch } from "react-redux";

export const ResetPassword = ({ navigation, route }) => {
    const dispatch = useDispatch();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isValid, setIsValid] = useState(false);
    const [email, setEmail] = useState(
        route?.params?.email ? route.params.email : ""
    );
    const [error, setError] = useState(null);
    const [emailOtp, setEmailOtp] = useState(false);
    const [loader, setLoader] = useState(false);

    const handleSubmit = e => {
        if (!isValid) {
            setError("Incorrect Email");
            return;
        }
        if (!password?.length) {
            setError("Enter Password");
            return;
        }
        if (!confirmPassword?.length) {
            setError("Enter Confirm Password");
            return;
        }
        if (password !== confirmPassword) {
            setError("Password does not match");
            return;
        }
        setError("");
        setLoader(true);
        dispatch(
            apiPostRequest({
                endPoint: endpoints.requestResetPassword,
                data: { email },
                action: () => {
                    setLoader(false);
                },
                success: () => {
                    setLoader(false);
                    setEmailOtp(true);
                },
                failure: e => {
                    setError(e);
                    setLoader(false);
                },
            })
        );
    };

    return (
        <View style={styles.container}>
            <RegexInput
                style={styles.inputStyles}
                placeholder="Enter edu email here"
                placeholderTextColor={"#000"}
                onChangeText={setEmail}
                inputMode="email"
                autoComplete="email"
                value={email}
                pattern={constants.studentEmailRegex}
                onValidation={setIsValid}
                autoCapitalize="none"
            />
            <TextInput
                style={styles.inputStyles}
                value={password}
                secureTextEntry={true}
                placeholder="Enter new password"
                placeholderTextColor={"#000"}
                onChangeText={setPassword}
                inputMode="text"
                autoComplete="current-password"
            />
            <TextInput
                style={styles.inputStyles}
                value={confirmPassword}
                secureTextEntry={true}
                placeholder="Enter confirm password"
                placeholderTextColor={"#000"}
                onChangeText={setConfirmPassword}
                inputMode="text"
                autoComplete="current-password"
            />
            <Text style={styles.hintText}>
                We will send you OTP to your email to verify.
            </Text>
            {error && (
                <View style={{ flexDirection: "row", marginTop: 15 }}>
                    <Svg
                        width={22}
                        height={22}
                        viewBox="0 0 33 33"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <Path
                            d="M16.5 23.375c.39 0 .716-.132.98-.396s.396-.59.395-.979c0-.39-.132-.716-.396-.98a1.325 1.325 0 00-.979-.395c-.39 0-.716.132-.98.396s-.396.59-.395.979c0 .39.132.716.396.98s.59.396.979.395zM15.125 16.5a1.375 1.375 0 102.75 0V11a1.375 1.375 0 10-2.75 0v5.5zM16.5 30.25c-1.902 0-3.69-.361-5.363-1.084a13.906 13.906 0 01-4.365-2.938 13.876 13.876 0 01-2.939-4.366c-.72-1.672-1.082-3.46-1.083-5.362 0-1.902.361-3.69 1.083-5.363a13.907 13.907 0 012.939-4.365 13.876 13.876 0 014.365-2.939c1.673-.72 3.46-1.082 5.363-1.083 1.902 0 3.69.361 5.363 1.083a13.907 13.907 0 014.365 2.939 13.896 13.896 0 012.94 4.365c.722 1.673 1.083 3.46 1.082 5.363 0 1.902-.361 3.69-1.084 5.363a13.906 13.906 0 01-2.938 4.365 13.896 13.896 0 01-4.366 2.94c-1.672.722-3.46 1.083-5.362 1.082z"
                            fill="url(#paint0_linear_277_2597)"
                        />
                        <Defs>
                            <SvgLinearGradient
                                id="paint0_linear_277_2597"
                                x1={2.75}
                                y1={9.53748}
                                x2={30.2572}
                                y2={10.1245}
                                gradientUnits="userSpaceOnUse"
                            >
                                <Stop stopColor="#F26647" />
                                <Stop offset={1} stopColor="#E91B1B" />
                            </SvgLinearGradient>
                        </Defs>
                    </Svg>
                    <Text
                        style={{
                            color: "#000",
                            fontSize: 12,
                            fontFamily: "Poppins",
                            fontStyle: "normal",
                            fontWeight: "400",
                            paddingLeft: 10,
                            maxWidth: "95%",
                        }}
                    >
                        {error}
                    </Text>
                </View>
            )}
            <Pressable onPress={handleSubmit} style={{ width: "80%" }}>
                <LinearGradient
                    colors={["#F26647", "#E91B1B"]}
                    style={styles.buttonView}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    {loader ? (
                        <ActivityIndicator size={"small"} color={"#fff"} />
                    ) : (
                        <Text style={styles.buttonText}>Submit</Text>
                    )}
                </LinearGradient>
            </Pressable>
            {emailOtp && (
                <ResetPasswordOTPSheet
                    navigation={navigation}
                    data={{ email, password }}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        flex: 1,
        backgroundColor: "#FFF",
    },
    inputStyles: {
        borderRadius: 9,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(0, 0, 0, 0.24)",
        width: "80%",
        height: 58,
        paddingLeft: 20,
        fontFamily: "Poppins",
        fontSize: 14,
        color: "#000",
        marginTop: "4%",
    },
    buttonView: {
        borderRadius: 11,
        width: "100%",
        height: 58,
        justifyContent: "center",
        alignItems: "center",
        marginTop: "8%",
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontFamily: "PoppinsBold",
    },
    hintText: {
        color: "grey",
        fontFamily: "Poppins",
        width: "70%",
        fontSize: 16,
        textAlign: "center",
        marginTop: "8%",
    },
});
