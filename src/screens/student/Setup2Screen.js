import {
    Text,
    Pressable,
    Image,
    KeyboardAvoidingView,
    Keyboard,
    View,
    ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { TextInput } from "react-native";
import React from "react";
import { useDispatch } from "react-redux";
import { apiPostRequest } from "../../redux/reducers/otpDataReducer";
import { endpoints } from "../../api_services/endpoints";
import { updateStatus } from "../../redux/reducers/authReducer";
import useGlobalState from "../../../StateContext";
import { verticalScale } from "../../constants/responsive";
import { colors } from "../../constants/colors";
import { LinearGradient } from "expo-linear-gradient";

export default function Setup2Screen({ navigation, route }) {
    const dispatch = useDispatch();
    const [chatFunction, setChatFunction] = useGlobalState();
    const [description, setDescription] = useState("");
    const [isLoading, setLoading] = useState(false);
    const submitBio = () => {
        setLoading(true);
        dispatch(
            apiPostRequest({
                endPoint: endpoints.auth.student.studentSetupFinish,
                data: {
                    about: description,
                },
                action: updateStatus("active"),
                success: () => {
                    setLoading(false);
                    navigation.navigate(route.params.route, route.params.data);
                    chatFunction();
                    setChatFunction(() => null);
                },
                failure: () => {
                    setLoading(false);
                },
            })
        );
    };

    return (
        <KeyboardAvoidingView
            behavior={"position"}
            enabled={true}
            style={{
                flex: 1,
                padding: 20,
                backgroundColor: colors.BACKGROUND,
            }}
        >
            <Pressable
                onPress={() => Keyboard.dismiss()}
                style={{
                    marginBottom: 20,
                    width: "100%",
                }}
            >
                <Text
                    style={{
                        fontSize: 25,
                        fontFamily: "PoppinsSemiBold",
                        lineHeight: 34,
                        letterSpacing: 0.25,
                    }}
                >
                    About me
                </Text>
                <Text
                    style={{
                        marginTop: 5,
                        fontFamily: "Poppins",
                        color: "gray",
                        fontSize: 15,
                    }}
                >
                    Tell us about yourself, your skills etc.
                </Text>
                <Image
                    style={{
                        alignSelf: "center",
                        width: 187,
                        height: 187,
                        marginVertical: 15,
                    }}
                    source={require("../../../assets/question_mark.png")}
                />
                <View style={{ width: "100%" }}>
                    <TextInput
                        style={{
                            height: verticalScale(180),
                            borderRadius: 9,
                            borderWidth: 1,
                            borderStyle: "solid",
                            borderColor: "rgba(0, 0, 0, 0.22)",
                            paddingTop: 15,
                            paddingLeft: 10,
                        }}
                        placeholder="Introduce yourself, highlight your skills, and drop your LinkedIn profile link"
                        placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                        multiline={true}
                        onChangeText={setDescription}
                        value={description}
                    />
                    <Pressable
                        style={{
                            width: "100%",
                            height: 50,
                            alignSelf: "center",
                            alignItems: "center",
                            borderRadius: 11,
                            marginTop: 15,
                        }}
                        onPress={submitBio}
                    >
                        <LinearGradient
                            colors={["#F26647", "#E91B1B"]}
                            style={{
                                borderRadius: 11,
                                width: "100%",
                                height: "100%",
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
                                        fontFamily: "MazzardBold1",
                                        fontSize: 20,
                                        color: "#fff",
                                    }}
                                >
                                    Finish Setup
                                </Text>
                            )}
                        </LinearGradient>
                    </Pressable>
                </View>
            </Pressable>
        </KeyboardAvoidingView>
    );
}
