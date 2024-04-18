// /@ts-check
import { useRef, useState } from "react";
import {
    View,
    Text,
    Image,
    TextInput,
    StyleSheet,
    Pressable,
    Linking,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import TouchableOpacity from "../../../components/TouchableOpacity";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";
import { useDispatch } from "react-redux";
import { apiPostRequest } from "../../../redux/reducers/otpDataReducer";
import { login, updateProfileInfo } from "../../../redux/reducers/authReducer";
import { endpoints } from "../../../api_services/endpoints";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import constants from "../../../constants/constants";
import React from "react";
import { moderateScale, verticalScale } from "../../../constants/responsive";
import messaging from "@react-native-firebase/messaging";
import { colors } from "../../../constants/colors";

export default function ClientSignUp2({ navigation, route }) {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [address, setAddress] = useState("");
    const [changes, setChanges] = useState(0);

    const dispatch = useDispatch();

    async function finishClientSignUp(e) {
        // @ts-expect-error
        dispatch(
            apiPostRequest({
                endPoint: endpoints.finishClientAuth,
                data: {
                    firstName,
                    lastName,
                    address,
                },
                action: login({ isClient: true }),
                success: res => {
                    dispatch(updateProfileInfo);
                    messaging().requestPermission();
                },
            })
        );
    }


    const queryfinal = useRef({
        key: constants.googleAPIKey,
        language: "en",
    }).current;


    const openTnc = () => {
        Linking.openURL("https://www.unigiig.com/terms_conditions");
    };
    const openPolicy = () => {
        Linking.openURL("https://www.unigiig.com/privacy-policy");
    };

    return (
        <KeyboardAwareScrollView
            extraHeight={verticalScale(140)}
            behavior={"padding"}
            style={{ flex: 1, backgroundColor: "#FFF" }}
            enabled
            keyboardShouldPersistTaps="always"
            contentContainerStyle={{
                alignItems: "center",
                alignSelf: "center",
                alignContent: "center",
                marginTop: 50,
            }}
        >
            {/* <ScrollView keyboardDismissMode='interactive' keyboardShouldPersistTaps='handled' automaticallyAdjustKeyboardInsets={true}> */}
            <Image
                source={require("../../../../assets/app_logo_small.png")}
                style={{
                    width: 131,
                    height: 145,
                    marginBottom: 40,
                    alignSelf: "center",
                }}
            ></Image>
            <Text
                style={{
                    color: "#263238",
                    textAlign: "center",
                    fontSize: 23,
                    fontFamily: "PoppinsRegular",
                    fontStyle: "normal",
                    fontWeight: "600",
                    lineHeight: 34,
                    letterSpacing: 0.23,
                    marginBottom: 10,
                    alignSelf: "center",
                }}
            >
                Finish Sign Up
            </Text>
            <View
                style={{
                    width: 116,
                    height: 3,
                    borderRadius: 11,
                    backgroundColor: "rgba(0, 0, 0, 0.46)",
                    marginBottom: 25,
                    alignSelf: "center",
                }}
            ></View>
            <TextInput
                style={[styles.textInput, { marginBottom: 25 }]}
                placeholder="First Name"
                placeholderTextColor={"rgba(0, 0, 0, 0.74)"}
                onChangeText={setFirstName}
            />
            <TextInput
                style={[styles.textInput, { marginBottom: 25 }]}
                placeholder="Last Name"
                placeholderTextColor={"rgba(0, 0, 0, 0.74)"}
                onChangeText={setLastName}
            />
            <View
                style={[
                    styles.textInput,
                    {
                        alignSelf: "stretch",
                        flexDirection: "row",
                        paddingVertical: 4,
                        paddingLeft: 10,
                    },
                ]}
            >
                <GooglePlacesAutocomplete
                    enablePoweredByContainer={true}
                    query={queryfinal} // that is Aarav's API token
                    onPress={(data, detail) => {
                        setAddress(data.description);
                    }}
                    placeholder={"Address"} // text input placeholder attribute goes here
                    textInputProps={{
                        value: address,
                        defaultValue: address,
                        // style: styles.textInput,
                        placeholderTextColor: "rgba(0, 0, 0, 0.74)",
                        onChangeText: newAddress => {
                            changes > 0 && setAddress(newAddress);
                            setChanges(c => c + 1);
                        },
                    }}
                />
            </View>
            <View
                style={{
                    width: moderateScale(280),
                    marginTop: 25,
                    alignItems: "center",
                }}
            >
                <Text style={styles.tandc}>
                    By signing-up, I agree to UniGiig’s
                </Text>
                <View
                    style={{
                        flexDirection: "row",
                    }}
                >
                    <Pressable onPress={openTnc}>
                        <Text
                            style={[
                                styles.tandc,
                                { color: colors.PRIMARY_COLOR },
                            ]}
                        >
                            Terms & Conditions
                        </Text>
                    </Pressable>
                    <Text
                        style={{
                            fontSize: 15,
                        }}
                    >
                        {" "}
                        and{" "}
                    </Text>
                    <Pressable onPress={openPolicy}>
                        <Text
                            style={[
                                styles.tandc,
                                { color: colors.PRIMARY_COLOR },
                            ]}
                        >
                            Privacy Policy
                        </Text>
                    </Pressable>
                </View>
            </View>
            <TouchableOpacity onPress={finishClientSignUp}>
                <LinearGradient
                    colors={["#F26647", "#E91B1B"]}
                    style={{
                        alignSelf: "center",
                        borderRadius: 11,
                        width: moderateScale(280),
                        height: 58.748,
                        justifyContent: "center",
                        alignItems: "center",
                        marginTop: 10,
                    }}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <Svg width={99} height={15} viewBox="0 0 99 15" fill="none">
                        <Path
                            d="M6.8 1.13c1.32 0 2.508.324 3.564.972a6.194 6.194 0 012.394 2.574l-2.34.882A3.945 3.945 0 008.924 4.01 4.13 4.13 0 006.8 3.452c-1.188 0-2.178.408-2.97 1.224C3.038 5.492 2.642 6.5 2.642 7.7c0 1.212.384 2.22 1.152 3.024.768.804 1.71 1.206 2.826 1.206.852 0 1.632-.246 2.34-.738a3.762 3.762 0 001.458-1.944H6.44V7.052h6.714c.024.36.036.57.036.63 0 1.848-.624 3.414-1.872 4.698-1.236 1.26-2.79 1.89-4.662 1.89-1.86 0-3.414-.624-4.662-1.872C.746 11.126.122 9.56.122 7.7c0-1.884.636-3.444 1.908-4.68C3.302 1.76 4.892 1.13 6.8 1.13zm17.455 9.018H16.82c.168.612.498 1.11.99 1.494a2.862 2.862 0 001.746.558c.924 0 1.656-.33 2.196-.99l2.178.63a4.637 4.637 0 01-1.818 1.782c-.768.432-1.62.648-2.556.648-1.44 0-2.646-.468-3.618-1.404-.96-.96-1.44-2.142-1.44-3.546 0-1.416.468-2.592 1.404-3.528.948-.948 2.118-1.422 3.51-1.422s2.556.474 3.492 1.422c.948.948 1.422 2.124 1.422 3.528 0 .228-.024.504-.072.828zm-7.416-1.746h5.166a2.729 2.729 0 00-.99-1.422 2.66 2.66 0 00-1.638-.54c-.588 0-1.116.18-1.584.54-.468.36-.786.834-.954 1.422zm8.091-1.8V4.64h1.332V2.804h2.25V4.64h2.322v1.962h-2.322v4.122c0 .324.108.594.324.81.216.216.492.324.828.324h1.17V14h-1.386c-.888 0-1.644-.282-2.268-.846-.612-.564-.918-1.266-.918-2.106V6.602H24.93zm20.792-2.646l-2.412.702c-.096-.336-.336-.624-.72-.864a2.427 2.427 0 00-1.314-.36c-.528 0-.978.132-1.35.396-.372.252-.558.564-.558.936 0 .468.384.864 1.152 1.188.312.132 1.002.354 2.07.666.78.216 1.404.45 1.872.702.372.192.672.414.9.666.564.588.846 1.35.846 2.286 0 1.212-.438 2.184-1.314 2.916-.864.72-1.986 1.08-3.366 1.08-1.248 0-2.316-.288-3.204-.864-.888-.6-1.464-1.332-1.728-2.196l2.412-.72c.096.408.378.756.846 1.044.48.276 1.038.414 1.674.414.648 0 1.188-.132 1.62-.396.432-.276.648-.63.648-1.062 0-.312-.15-.606-.45-.882a2.724 2.724 0 00-.522-.306c-.192-.096-.528-.222-1.008-.378-1.5-.444-2.514-.804-3.042-1.08-1.212-.648-1.818-1.614-1.818-2.898 0-1.14.396-2.058 1.188-2.754.816-.708 1.848-1.062 3.096-1.062 1.104 0 2.064.27 2.88.81.816.528 1.35 1.2 1.602 2.016zm1.18 2.646V4.64h1.333V2.804h2.25V4.64h2.322v1.962h-2.322v4.122c0 .324.108.594.324.81.216.216.492.324.828.324h1.17V14H51.42c-.888 0-1.644-.282-2.268-.846-.612-.564-.918-1.266-.918-2.106V6.602h-1.332zM58.41 4.37c1.056 0 2.004.336 2.844 1.008V4.64h2.232V14h-2.232v-.738a4.433 4.433 0 01-2.844 1.008c-1.284 0-2.37-.468-3.258-1.404-.864-.948-1.296-2.13-1.296-3.546s.432-2.592 1.296-3.528c.876-.948 1.962-1.422 3.258-1.422zm2.07 3.024a2.336 2.336 0 00-1.782-.774c-.72 0-1.32.258-1.8.774s-.72 1.158-.72 1.926.24 1.41.72 1.926 1.08.774 1.8.774c.708 0 1.302-.258 1.782-.774.492-.528.738-1.17.738-1.926s-.246-1.398-.738-1.926zm7.165-2.754v1.152c.648-.948 1.674-1.422 3.078-1.422v2.502a2.259 2.259 0 00-.918-.198c-.624 0-1.14.21-1.548.63-.408.408-.612.924-.612 1.548V14h-2.25V4.64h2.25zm3.533 1.962V4.64h1.332V2.804h2.25V4.64h2.322v1.962H74.76v4.122c0 .324.108.594.324.81.216.216.492.324.828.324h1.17V14h-1.386c-.888 0-1.644-.282-2.268-.846-.612-.564-.918-1.266-.918-2.106V6.602h-1.332zm16.71 3.546h-7.434c.168.612.498 1.11.99 1.494a2.862 2.862 0 001.745.558c.925 0 1.657-.33 2.197-.99l2.178.63a4.637 4.637 0 01-1.818 1.782c-.768.432-1.62.648-2.556.648-1.44 0-2.647-.468-3.618-1.404-.96-.96-1.44-2.142-1.44-3.546 0-1.416.468-2.592 1.403-3.528.949-.948 2.118-1.422 3.51-1.422s2.556.474 3.492 1.422c.948.948 1.422 2.124 1.422 3.528 0 .228-.023.504-.072.828zm-7.416-1.746h5.166a2.729 2.729 0 00-.99-1.422 2.66 2.66 0 00-1.638-.54c-.589 0-1.117.18-1.585.54-.468.36-.785.834-.953 1.422zM93.549 4.37c1.056 0 2.004.336 2.844 1.008V.5h2.232V14h-2.232v-.738a4.433 4.433 0 01-2.844 1.008c-1.284 0-2.37-.468-3.258-1.404-.864-.948-1.296-2.13-1.296-3.546s.432-2.592 1.296-3.528c.876-.948 1.962-1.422 3.258-1.422zm2.07 3.024a2.336 2.336 0 00-1.782-.774c-.72 0-1.32.258-1.8.774s-.72 1.158-.72 1.926.24 1.41.72 1.926 1.08.774 1.8.774c.708 0 1.302-.258 1.782-.774.492-.528.738-1.17.738-1.926s-.246-1.398-.738-1.926z"
                            fill="#fff"
                        />
                    </Svg>
                </LinearGradient>
            </TouchableOpacity>
            {/* </ScrollView> */}
        </KeyboardAwareScrollView>
    );
}

const styles = StyleSheet.create({
    textInput: {
        borderRadius: 9,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(0, 0, 0, 0.24)",
        width: moderateScale(280),
        paddingVertical: 20,
        paddingLeft: 20,
        alignSelf: "center",
    },
    tandc: {
        fontSize: 15,
        textAlign: "center",
    },
});
