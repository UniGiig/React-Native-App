import {
    View,
    Text,
    TextInput,
    StyleSheet,
    Pressable,
    ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import Svg, {
    Path,
    Defs,
    Stop,
    LinearGradient as SvgLinearGradient,
} from "react-native-svg";
import { endpoints } from "../../../api_services/endpoints";
import { resetPasswordPostRequest } from "../../../redux/reducers/otpDataReducer";
import { useDispatch } from "react-redux";
import Toast from "react-native-root-toast";

export const NewPassword = ({ navigation, route }) => {
    const dispatch = useDispatch();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const email = route?.params?.email;
    const jwt = route?.params?.jwt;
    const [error, setError] = useState(null);
    const [loader, setLoader] = useState(false);

    const handleSubmit = e => {
        if (!password?.length) {
            setError("Enter Password");
            return;
        }
        if (password?.length < 8) {
            setError("Password should be at least 8 characters long");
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
            resetPasswordPostRequest({
                endPoint: endpoints.resetPassword,
                data: { email, password },
                token: jwt,
                action: () => {
                    setLoader(false);
                },
                success: () => {
                    setLoader(false);
                    navigation.pop(2);
                    Toast.show(
                        "Your password has been reset successfully",
                        5000
                    );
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
            <Text style={styles.hintText}>Create a new password!</Text>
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
                            color: "#E91B1B",
                            fontSize: 12,
                            fontFamily: "Poppins",
                            fontStyle: "normal",
                            fontWeight: "400",
                            paddingLeft: 10,
                            maxWidth: "95%",
                            marginTop: 2,
                        }}
                    >
                        {error}
                    </Text>
                </View>
            )}
            <Pressable
                disabled={loader}
                onPress={handleSubmit}
                style={{ width: "80%" }}
            >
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
