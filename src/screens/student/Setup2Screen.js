import { Text, Pressable, Image, KeyboardAvoidingView, Keyboard } from "react-native";
import { useState } from "react";
import { TextInput } from "react-native";
import React from "react";
import { useDispatch } from "react-redux";
import { apiPostRequest } from "../../redux/reducers/otpDataReducer";
import { endpoints } from "../../api_services/endpoints";
import { updateStatus } from "../../redux/reducers/authReducer";
import useGlobalState from "../../../StateContext";
import { verticalScale } from "../../constants/responsive";

export default function Setup2Screen({ navigation, route }) {
    const [description, setDescription] = useState("");
    const dispatch = useDispatch();
    const [chatFunction, setChatFunction] = useGlobalState()

    const submitBio = () => {
        dispatch(
            apiPostRequest({
                endPoint: endpoints.auth.student.studentSetupFinish,
                data: {
                    about: description,
                },
                action: updateStatus("active"),
                success: () => {
                    navigation.navigate(route.params.route, route.params.data);
                    chatFunction();
                    setChatFunction(() => null);
                },
            })
        );
    };

    return (
        <KeyboardAvoidingView behavior={'position'} enabled={true} style={{  flex: 1 }}>
        <Pressable onPress={() => Keyboard.dismiss()} style={{ marginLeft: 20, marginBottom: 20,}}>
            <Text
                style={{
                    fontSize: 25,
                    paddingTop: 20,
                    fontWeight: "600",
                    lineHeight: 34,
                    letterSpacing: 0.25,
                }}
            >
                About me
            </Text>
            <Text style={{ paddingTop: 20, color: "gray", fontSize: 15 }}>
                Tell us about yourself, your skills etc.
            </Text>
            <Image
                style={{ alignSelf: "center", width: 187, height: 187 }}
                source={require("../../../assets/question_mark.png")}
            />
            <TextInput
                style={{
                    width: "80%",
                    height: verticalScale(180),
                    paddingLeft: 10,
                    borderRadius: 9,
                    borderWidth: 1,
                    borderStyle: "solid",
                    borderColor: "rgba(0, 0, 0, 0.22)",
                    marginTop: 15,
                    paddingTop: 15,
                    alignSelf: "center",
                }}
                placeholder="Type Here"
                placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                multiline={true}
                onChangeText={setDescription}
                value={description}
            />
            <Pressable
                style={{
                    paddingTop: 10,
                    width: 300,
                    height: 50,
                    backgroundColor: "#F26647",
                    alignSelf: "center",
                    alignItems: "center",
                    borderRadius: 11,
                    marginTop: 15,
                }}
                onPress={submitBio}
            >
                <Text
                    style={{
                        fontSize: 22,
                        alignItems: "center",
                        color: "white",
                    }}
                >
                    Finish Setup
                </Text>
            </Pressable>
            </Pressable>
        </KeyboardAvoidingView>
    );
}
