import {
    StyleSheet,
    Text,
    TextInput,
    View,
    Image,
    Pressable,
    KeyboardAvoidingView,
    Keyboard,
    Platform,
    PermissionsAndroid,
    Alert,
    Dimensions,
    ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import Svg, {
    Path,
    Defs,
    Stop,
    LinearGradient as SvgLinearGradient,
} from "react-native-svg";
import { endpoints } from "../../../api_services/endpoints";
import RegexInput from "../../../components/Input";
import { useDispatch } from "react-redux";
import { apiPostRequest } from "../../../redux/reducers/otpDataReducer";
import { login } from "../../../redux/reducers/authReducer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import messaging from "@react-native-firebase/messaging";
import constants from "../../../constants/constants";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { verticalScale } from "../../../constants/responsive";

export default function LoginScreen({ route, navigation }) {
    // If we were provided an email in the params, use it
    const [email, setEmail] = useState(
        route?.params?.email ? route.params.email : ""
    );
    const [password, setPassword] = useState("123456789");

    const [error, setError] = useState(null);
    const [isValid, setIsValid] = useState(false);
    const [isLoading, setLoading] = useState(false);

    const dispatch = useDispatch();

    const errors = {
        credentials: "Incorrect Email or Password",
        server: "Error 500: Internal Server Error. \n Please report this to the owner of the site",
    };

    const handleSubmit = e => {
        if (!isValid) {
            setError(errors.credentials);
            return;
        }
        setLoading(true);
        dispatch(
            apiPostRequest({
                endPoint: endpoints.studentLogin,
                data: {
                    email,
                    password,
                    platform: Platform.OS,
                },
                failure: err => {
                    setLoading(false);
                    setError(err);
                },
                success,
                action: data =>
                    login({ isClient: false, status: data.data.status }),
                noToast: true,
            })
        );
    };

    async function success(data) {
        setLoading(false);
        let tempData = data.data;
        tempData.isClient = false;
        try {
            await AsyncStorage.setItem("UserInfo", JSON.stringify(tempData));
        } catch (e) {
            // saving error
        }
        await messaging().requestPermission();
    }
    return (
        <KeyboardAwareScrollView
            extraHeight={verticalScale(140)}
            style={{ flex: 1, backgroundColor: "#FFF" }}
        >
            <Pressable onPress={Keyboard.dismiss}>
                <View
                    style={{
                        flex: 1,
                        alignItems: "center",
                        paddingBottom: 22,
                    }}
                >
                    <Image
                        source={require("../../../../assets/app_logo_small.png")}
                        style={{
                            width: 131,
                            height: 145,
                            marginVertical: 40,
                            alignSelf: "center",
                        }}
                    ></Image>
                    <Svg
                        width={154}
                        height={24}
                        viewBox="0 0 154 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ marginBottom: 10, alignSelf: "center" }}
                    >
                        <Path
                            d="M12.569 5.166l-3.082.897c-.123-.43-.43-.797-.92-1.104-.491-.307-1.05-.46-1.68-.46-.674 0-1.25.169-1.724.506-.476.322-.713.72-.713 1.196 0 .598.49 1.104 1.472 1.518.398.169 1.28.452 2.645.851.996.276 1.794.575 2.392.897.475.245.858.529 1.15.851.72.751 1.08 1.725 1.08 2.921 0 1.549-.56 2.79-1.678 3.726-1.104.92-2.538 1.38-4.301 1.38-1.595 0-2.96-.368-4.094-1.104-1.135-.767-1.871-1.702-2.208-2.806l3.082-.92c.122.521.483.966 1.08 1.334.614.353 1.327.529 2.14.529.828 0 1.518-.169 2.07-.506.552-.353.828-.805.828-1.357 0-.399-.192-.774-.575-1.127a3.479 3.479 0 00-.667-.391c-.246-.123-.675-.284-1.288-.483-1.917-.567-3.213-1.027-3.887-1.38-1.55-.828-2.323-2.062-2.323-3.703 0-1.457.506-2.63 1.518-3.519 1.042-.905 2.36-1.357 3.956-1.357 1.41 0 2.637.345 3.68 1.035 1.042.675 1.725 1.533 2.047 2.576zm1.738 3.381V6.04h1.702V3.694h2.875V6.04h2.967v2.507h-2.967v5.267c0 .414.138.759.414 1.035.276.276.629.414 1.058.414h1.495V18h-1.77c-1.136 0-2.102-.36-2.899-1.081-.782-.72-1.173-1.618-1.173-2.691V8.547h-1.702zm9.552 5.129V6.04h2.875v6.808c0 .782.253 1.441.76 1.978.52.521 1.172.782 1.954.782.767 0 1.41-.26 1.932-.782.521-.537.782-1.196.782-1.978V6.04h2.875V18h-2.875v-1.449c-.874 1.196-2.07 1.794-3.588 1.794-1.365 0-2.492-.445-3.38-1.334-.89-.89-1.335-2.001-1.335-3.335zm19.223-7.981c1.35 0 2.561.43 3.634 1.288V.75h2.852V18h-2.852v-.943c-1.073.859-2.284 1.288-3.634 1.288-1.64 0-3.028-.598-4.163-1.794-1.104-1.211-1.656-2.722-1.656-4.531 0-1.81.552-3.312 1.656-4.508 1.12-1.211 2.507-1.817 4.163-1.817zm2.645 3.864c-.613-.66-1.372-.989-2.277-.989-.92 0-1.686.33-2.3.989-.613.66-.92 1.48-.92 2.461 0 .981.307 1.802.92 2.461.614.66 1.38.989 2.3.989.905 0 1.664-.33 2.277-.989.63-.675.943-1.495.943-2.461 0-.966-.314-1.786-.943-2.461zm18.54 3.519h-9.499a3.55 3.55 0 001.265 1.909c.644.475 1.388.713 2.231.713 1.18 0 2.116-.422 2.806-1.265l2.783.805a5.925 5.925 0 01-2.323 2.277c-.981.552-2.07.828-3.266.828-1.84 0-3.381-.598-4.623-1.794-1.227-1.227-1.84-2.737-1.84-4.531 0-1.81.598-3.312 1.794-4.508 1.211-1.211 2.706-1.817 4.485-1.817 1.779 0 3.266.606 4.462 1.817 1.211 1.211 1.817 2.714 1.817 4.508 0 .291-.03.644-.092 1.058zm-9.476-2.231h6.601a3.487 3.487 0 00-1.265-1.817 3.398 3.398 0 00-2.093-.69c-.751 0-1.426.23-2.024.69a3.41 3.41 0 00-1.219 1.817zM66.349 18V6.04h2.875v1.449c.874-1.196 2.07-1.794 3.588-1.794 1.35 0 2.469.445 3.358 1.334.904.905 1.357 2.016 1.357 3.335V18h-2.875v-6.831c0-.782-.26-1.434-.782-1.955-.506-.521-1.142-.782-1.91-.782-.781 0-1.433.26-1.954.782-.522.521-.782 1.173-.782 1.955V18h-2.875zM79.2 8.547V6.04h1.702V3.694h2.875V6.04h2.967v2.507h-2.967v5.267c0 .414.138.759.414 1.035.276.276.629.414 1.058.414h1.495V18h-1.77c-1.135 0-2.101-.36-2.899-1.081-.782-.72-1.173-1.618-1.173-2.691V8.547h-1.702zM95.028 1.9h3.082v13.248h8.119V18H95.028V1.9zm14.364 14.651c-1.196-1.211-1.794-2.722-1.794-4.531 0-1.81.598-3.312 1.794-4.508 1.212-1.211 2.722-1.817 4.531-1.817 1.81 0 3.32.606 4.531 1.817 1.212 1.196 1.817 2.699 1.817 4.508 0 1.81-.605 3.32-1.817 4.531-1.226 1.196-2.737 1.794-4.531 1.794-1.794 0-3.304-.598-4.531-1.794zm4.531-7.981c-.95 0-1.748.33-2.392.989-.644.66-.966 1.48-.966 2.461 0 .981.322 1.802.966 2.461.644.66 1.442.989 2.392.989.951 0 1.748-.33 2.392-.989.644-.66.966-1.48.966-2.461 0-.981-.322-1.802-.966-2.461-.644-.66-1.441-.989-2.392-.989zm13.942-2.875c1.35 0 2.561.43 3.634 1.288V6.04h2.852v11.638c0 1.64-.575 3.028-1.725 4.163-1.134 1.12-2.537 1.679-4.209 1.679a6.571 6.571 0 01-3.588-1.035c-1.088-.675-1.84-1.526-2.254-2.553l2.875-.828c.215.46.591.836 1.127 1.127.537.291 1.12.437 1.748.437.874 0 1.626-.291 2.254-.874.614-.567.92-1.273.92-2.116v-.621c-1.073.859-2.284 1.288-3.634 1.288-1.64 0-3.028-.598-4.163-1.794-1.104-1.211-1.656-2.722-1.656-4.531 0-1.81.552-3.312 1.656-4.508 1.12-1.211 2.507-1.817 4.163-1.817zm2.645 3.864c-.613-.66-1.372-.989-2.277-.989-.92 0-1.686.33-2.3.989-.613.66-.92 1.48-.92 2.461 0 .981.307 1.802.92 2.461.614.66 1.38.989 2.3.989.905 0 1.664-.33 2.277-.989.629-.675.943-1.495.943-2.461 0-.966-.314-1.786-.943-2.461zM139.896 18h-2.875V6.04h2.875V18zm-1.449-13.018c-.521 0-.958-.176-1.311-.529-.337-.353-.506-.79-.506-1.311 0-.521.169-.95.506-1.288.353-.353.79-.529 1.311-.529.521 0 .958.176 1.311.529.353.337.529.767.529 1.288s-.176.958-.529 1.311c-.337.353-.774.529-1.311.529zM142.574 18V6.04h2.875v1.449c.874-1.196 2.07-1.794 3.588-1.794 1.349 0 2.469.445 3.358 1.334.905.905 1.357 2.016 1.357 3.335V18h-2.875v-6.831c0-.782-.261-1.434-.782-1.955-.506-.521-1.142-.782-1.909-.782-.782 0-1.434.26-1.955.782-.521.521-.782 1.173-.782 1.955V18h-2.875z"
                            fill="#263238"
                        />
                    </Svg>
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
                    <RegexInput
                        style={{
                            borderRadius: 9,
                            borderWidth: 1,
                            borderStyle: "solid",
                            borderColor: "rgba(0, 0, 0, 0.24)",
                            width: 319,
                            height: 58.748,
                            paddingLeft: 20,
                            marginBottom: 25,
                        }}
                        placeholder="Enter edu email here"
                        placeholderTextColor={"#000"}
                        onChangeText={setEmail}
                        inputMode="email"
                        autoComplete="email"
                        pattern={constants.studentEmailRegex}
                        onValidation={setIsValid}
                        autoCapitalize="none"
                    />
                    <TextInput
                        secureTextEntry={true}
                        placeholder="Enter password here"
                        placeholderTextColor={"#000"}
                        onChangeText={setPassword}
                        inputMode="text"
                        autoComplete="current-password"
                        style={{
                            borderRadius: 9,
                            borderWidth: 1,
                            borderStyle: "solid",
                            borderColor: "rgba(0, 0, 0, 0.24)",
                            width: 319,
                            height: 58.748,
                            paddingLeft: 20,
                        }}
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
                                }}
                            >
                                {error}
                            </Text>
                        </View>
                    )}
                    <Pressable onPress={isLoading ? () => {} : handleSubmit}>
                        <LinearGradient
                            colors={["#F26647", "#E91B1B"]}
                            style={{
                                borderRadius: 11,
                                backgroundColor:
                                    "linear-gradient(122deg,  0%,  100%)",
                                width: 319,
                                height: 58.748,
                                justifyContent: "center",
                                alignItems: "center",
                                marginTop: 15,
                            }}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            {isLoading ? (
                                <ActivityIndicator />
                            ) : (
                                <Svg
                                    width={46}
                                    height={19}
                                    viewBox="0 0 46 19"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <Path
                                        d="M.428 1.4H2.84v10.368h6.354V14H.428V1.4zM11.49 12.866c-.936-.948-1.404-2.13-1.404-3.546s.468-2.592 1.404-3.528c.948-.948 2.13-1.422 3.546-1.422s2.598.474 3.546 1.422c.948.936 1.422 2.112 1.422 3.528s-.474 2.598-1.422 3.546c-.96.936-2.142 1.404-3.546 1.404s-2.586-.468-3.546-1.404zm3.546-6.246c-.744 0-1.368.258-1.872.774s-.756 1.158-.756 1.926.252 1.41.756 1.926 1.128.774 1.872.774c.744 0 1.368-.258 1.872-.774s.756-1.158.756-1.926-.252-1.41-.756-1.926-1.128-.774-1.872-.774zm10.73-2.25c1.057 0 2.005.336 2.845 1.008V4.64h2.232v9.108c0 1.284-.45 2.37-1.35 3.258-.888.876-1.986 1.314-3.294 1.314-1.02 0-1.956-.27-2.808-.81-.852-.528-1.44-1.194-1.764-1.998l2.25-.648c.168.36.462.654.882.882.42.228.876.342 1.368.342.684 0 1.272-.228 1.764-.684.48-.444.72-.996.72-1.656v-.486a4.433 4.433 0 01-2.844 1.008c-1.284 0-2.37-.468-3.258-1.404-.864-.948-1.296-2.13-1.296-3.546s.432-2.592 1.296-3.528c.876-.948 1.962-1.422 3.258-1.422zm2.07 3.024a2.336 2.336 0 00-1.781-.774c-.72 0-1.32.258-1.8.774s-.72 1.158-.72 1.926.24 1.41.72 1.926 1.08.774 1.8.774c.708 0 1.302-.258 1.782-.774.492-.528.738-1.17.738-1.926s-.246-1.398-.738-1.926zM35.003 14h-2.25V4.64h2.25V14zM33.868 3.812c-.408 0-.75-.138-1.026-.414a1.427 1.427 0 01-.396-1.026c0-.408.132-.744.396-1.008A1.393 1.393 0 0133.868.95c.408 0 .75.138 1.026.414.276.264.414.6.414 1.008 0 .408-.138.75-.414 1.026-.264.276-.606.414-1.026.414zM36.918 14V4.64h2.25v1.134c.684-.936 1.62-1.404 2.808-1.404 1.056 0 1.932.348 2.628 1.044.708.708 1.062 1.578 1.062 2.61V14h-2.25V8.654c0-.612-.204-1.122-.612-1.53-.396-.408-.894-.612-1.494-.612-.612 0-1.122.204-1.53.612-.408.408-.612.918-.612 1.53V14h-2.25z"
                                        fill="#fff"
                                    />
                                </Svg>
                            )}
                        </LinearGradient>
                    </Pressable>
                    <View flexDirection="row" style={{ marginTop: "2%" }}>
                        <Text>Not already a member? </Text>
                        <Text
                            style={{
                                color: "#EC3229",
                                fontFamily: "PoppinsBold",
                            }}
                            onPress={() => {
                                navigation.navigate("Student Register");
                            }}
                        >
                            Register
                        </Text>
                    </View>
                    <Text
                        style={{
                            marginTop: "6%",
                            color: "#EC3229",
                            fontFamily: "PoppinsBold",
                            fontSize: 14,
                            textDecorationLine: "underline",
                        }}
                        onPress={() => {
                            navigation.navigate("Reset Password", {
                                email,
                            });
                        }}
                    >
                        Reset Password
                    </Text>
                </View>
            </Pressable>
        </KeyboardAwareScrollView>
    );
}
