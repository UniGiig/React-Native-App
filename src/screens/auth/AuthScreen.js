import * as Updates from "expo-updates";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect } from "react";
import { Dimensions, Image, StyleSheet, View, Text } from "react-native";
import { Path, Svg } from "react-native-svg";
import { useDispatch } from "react-redux";
import TouchableOpacity from "../../components/TouchableOpacity";
import { colors } from "../../constants/colors";
import { verticalScale } from "../../constants/responsive";
import { login, setToken } from "../../redux/reducers/authReducer";
import crashlytics from '@react-native-firebase/crashlytics';
import messaging from "@react-native-firebase/messaging";
import FastImage from "react-native-fast-image";
import * as Application from 'expo-application';
import constants from "../../constants/constants";

export default function AuthScreen({ navigation }) {
    const dispatch = useDispatch();
    useEffect(() => {
        getData();
    }, []);
    async function getData() {
        try {
            const value = await AsyncStorage.getItem("UserInfo");
            const token = await messaging().getToken();
            const deviceId = await Application.getIosIdForVendorAsync();
            console.log('------>', token);
            console.log('------>', deviceId);
            if (!messaging().isDeviceRegisteredForRemoteMessages) {
                console.log(messaging().isDeviceRegisteredForRemoteMessages);
                await messaging().registerDeviceForRemoteMessages();
            }

            if (value) {
                let tempInfo = JSON.parse(value);

                if (tempInfo) {
                    crashlytics().setUserId(tempInfo?._id?.toString() || '');
                    dispatch(login({ isClient: tempInfo.isClient }));
                    dispatch(setToken(tempInfo.token));
                }
            }
        } catch (e) {
            // error reading value
            console.log(e);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <FastImage
                    source={require("../../../assets/app_logo_small.png")}
                    style={styles.logoImage}
                />
            </View>
            <View style={styles.contentContainer}>
                <Text style={styles.welcomeText}>Matching Students with Paid Gigs!</Text>
                <Text style={styles.descriptionText}>Coaching, Babysitting & More</Text>
                <TouchableOpacity
                    onPress={e => {
                        navigation.navigate("Client");
                    }}
                    style={styles.linearGradientButton}
                >
                    <LinearGradient
                        colors={["#F26647", "#E91B1B"]}
                        style={{
                            borderRadius: 11,
                            width: 319,
                            height: 58.748,
                            flexShrink: 0,
                            justifyContent: "center",
                            alignItems: "center",
                            marginTop: 25,
                        }}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <Svg
                            width={50}
                            height={15}
                            viewBox="0 0 50 15"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <Path
                                d="M6.706 1.13c1.308 0 2.484.324 3.528.972a6.097 6.097 0 012.358 2.574l-2.34.882a3.852 3.852 0 00-1.476-1.53 3.872 3.872 0 00-2.07-.576c-1.152 0-2.118.408-2.898 1.224C3.04 5.48 2.656 6.488 2.656 7.7s.384 2.22 1.152 3.024c.768.804 1.734 1.206 2.898 1.206.756 0 1.446-.186 2.07-.558a3.852 3.852 0 001.476-1.53l2.34.882c-.516 1.08-1.302 1.944-2.358 2.592-1.056.636-2.232.954-3.528.954-1.86 0-3.426-.624-4.698-1.872C.76 11.126.136 9.56.136 7.7c0-1.872.624-3.432 1.872-4.68 1.26-1.26 2.826-1.89 4.698-1.89zM16.4 14h-2.25V.5h2.25V14zm4.166 0h-2.25V4.64h2.25V14zM19.433 3.812c-.408 0-.75-.138-1.026-.414a1.427 1.427 0 01-.396-1.026c0-.408.132-.744.396-1.008A1.393 1.393 0 0119.433.95c.408 0 .75.138 1.026.414.276.264.414.6.414 1.008 0 .408-.138.75-.414 1.026-.264.276-.606.414-1.026.414zm12.464 6.336h-7.434c.168.612.498 1.11.99 1.494a2.862 2.862 0 001.746.558c.924 0 1.656-.33 2.196-.99l2.178.63a4.637 4.637 0 01-1.818 1.782c-.768.432-1.62.648-2.556.648-1.44 0-2.646-.468-3.618-1.404-.96-.96-1.44-2.142-1.44-3.546 0-1.416.468-2.592 1.404-3.528.948-.948 2.118-1.422 3.51-1.422s2.556.474 3.492 1.422c.948.948 1.422 2.124 1.422 3.528 0 .228-.024.504-.072.828zm-7.416-1.746h5.166a2.729 2.729 0 00-.99-1.422 2.66 2.66 0 00-1.638-.54c-.588 0-1.116.18-1.584.54-.468.36-.786.834-.954 1.422zM33.347 14V4.64h2.25v1.134c.684-.936 1.62-1.404 2.808-1.404 1.056 0 1.932.348 2.628 1.044.708.708 1.062 1.578 1.062 2.61V14h-2.25V8.654c0-.612-.204-1.122-.612-1.53-.396-.408-.894-.612-1.494-.612-.612 0-1.122.204-1.53.612-.408.408-.612.918-.612 1.53V14h-2.25zm9.878-7.398V4.64h1.332V2.804h2.25V4.64h2.322v1.962h-2.322v4.122c0 .324.108.594.324.81.216.216.492.324.828.324h1.17V14h-1.386c-.888 0-1.644-.282-2.268-.846-.612-.564-.918-1.266-.918-2.106V6.602h-1.332z"
                                fill="#fff"
                            />
                        </Svg>
                    </LinearGradient>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={e => {
                        navigation.navigate("Student Login");
                    }}
                    style={styles.borderButton}
                >
                    <View style={styles.studentButton}>
                        <Svg
                            width={67}
                            height={15}
                            viewBox="0 0 67 15"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <Path
                                d="M9.2 3.956l-2.411.702c-.096-.336-.336-.624-.72-.864a2.427 2.427 0 00-1.314-.36c-.528 0-.978.132-1.35.396-.372.252-.558.564-.558.936 0 .468.384.864 1.152 1.188.312.132 1.002.354 2.07.666.78.216 1.404.45 1.872.702.372.192.672.414.9.666.564.588.846 1.35.846 2.286 0 1.212-.438 2.184-1.314 2.916-.864.72-1.986 1.08-3.366 1.08-1.248 0-2.316-.288-3.204-.864-.888-.6-1.464-1.332-1.728-2.196l2.412-.72c.096.408.378.756.846 1.044.48.276 1.038.414 1.674.414.648 0 1.188-.132 1.62-.396.432-.276.648-.63.648-1.062 0-.312-.15-.606-.45-.882a2.724 2.724 0 00-.522-.306c-.192-.096-.528-.222-1.008-.378-1.5-.444-2.514-.804-3.042-1.08C1.04 7.196.435 6.23.435 4.946c0-1.14.396-2.058 1.188-2.754.816-.708 1.848-1.062 3.096-1.062 1.104 0 2.064.27 2.88.81.816.528 1.35 1.2 1.602 2.016zm1.181 2.646V4.64h1.332V2.804h2.25V4.64h2.322v1.962h-2.322v4.122c0 .324.108.594.324.81.216.216.492.324.828.324h1.17V14H14.9c-.888 0-1.644-.282-2.268-.846-.612-.564-.918-1.266-.918-2.106V6.602h-1.332zm7.296 4.014V4.64h2.25v5.328c0 .612.198 1.128.594 1.548.408.408.918.612 1.53.612.6 0 1.104-.204 1.512-.612.408-.42.612-.936.612-1.548V4.64h2.25V14h-2.25v-1.134c-.684.936-1.62 1.404-2.808 1.404-1.068 0-1.95-.348-2.646-1.044-.696-.696-1.044-1.566-1.044-2.61zM32.54 4.37c1.056 0 2.004.336 2.844 1.008V.5h2.232V14h-2.232v-.738a4.433 4.433 0 01-2.844 1.008c-1.284 0-2.37-.468-3.258-1.404-.864-.948-1.296-2.13-1.296-3.546s.432-2.592 1.296-3.528c.876-.948 1.962-1.422 3.258-1.422zm2.07 3.024a2.336 2.336 0 00-1.782-.774c-.72 0-1.32.258-1.8.774s-.72 1.158-.72 1.926.24 1.41.72 1.926 1.08.774 1.8.774c.708 0 1.302-.258 1.782-.774.492-.528.738-1.17.738-1.926s-.246-1.398-.738-1.926zm14.33 2.754h-7.435c.168.612.498 1.11.99 1.494a2.862 2.862 0 001.746.558c.924 0 1.656-.33 2.196-.99l2.178.63a4.637 4.637 0 01-1.818 1.782c-.768.432-1.62.648-2.556.648-1.44 0-2.646-.468-3.618-1.404-.96-.96-1.44-2.142-1.44-3.546 0-1.416.468-2.592 1.404-3.528.948-.948 2.118-1.422 3.51-1.422s2.556.474 3.492 1.422c.948.948 1.422 2.124 1.422 3.528 0 .228-.024.504-.072.828zm-7.417-1.746h5.166a2.729 2.729 0 00-.99-1.422 2.66 2.66 0 00-1.638-.54c-.588 0-1.116.18-1.584.54-.468.36-.786.834-.954 1.422zM50.39 14V4.64h2.25v1.134c.684-.936 1.62-1.404 2.808-1.404 1.056 0 1.932.348 2.628 1.044.708.708 1.063 1.578 1.063 2.61V14h-2.25V8.654c0-.612-.204-1.122-.612-1.53-.397-.408-.895-.612-1.495-.612-.611 0-1.121.204-1.53.612-.407.408-.611.918-.611 1.53V14h-2.25zm9.879-7.398V4.64H61.6V2.804h2.25V4.64h2.322v1.962H63.85v4.122c0 .324.108.594.324.81.216.216.492.324.828.324h1.17V14h-1.386c-.888 0-1.644-.282-2.268-.846-.612-.564-.918-1.266-.918-2.106V6.602h-1.332z"
                                fill="#000"
                            />
                        </Svg>
                    </View>
                </TouchableOpacity>
                {constants.channelName === "private" && <Text>
                    Build {Updates.runtimeVersion} on channel {Updates.channel}{" "}
                    and are{" "}
                    {Updates.isEmbeddedLaunch
                        ? "on the default build"
                        : "using update " + Updates.updateId}{" "}
                    we have a {Updates.checkAutomatically}. This is{" "}
                    {!Updates.isEmergencyLaunch && "not"} an emergency launch.{" "}
                </Text>}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    welcomeText: {
        fontSize: 24,
        fontFamily: "Mazzard",
        fontWeight: "600",
        textAlign: 'center',
        width: "70%"
    },
    descriptionText: {
        fontSize: 16,
        fontFamily: "Mazzard",
        fontWeight: "400",
        textAlign: 'center',
        width: "70%",
        marginTop: 10,
        marginBottom: 20
    },
    studentButton: {
        width: 319,
        height: 58.748,
        borderRadius: 11,
        borderStyle: "solid",
        borderWidth: 1,
        borderColor: "#000",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 25,
    },
    container: {
        flex: 1,
        backgroundColor: "white",
    },
    logoContainer: {
        backgroundColor: colors.WHITE,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: Dimensions.get("window").height / 8,
    },
    logoImage: {
        width: verticalScale(200),
        height: verticalScale(200),
    },
    contentContainer: {
        backgroundColor: colors.WHITE,
        flex: 1,
        alignItems: "center",
        // marginLeft: "auto",
        // marginRight: "auto",
    },
    svg: {
        // SVG styling
    },
    linearGradientButton: {
        // Linear Gradient Button styling
    },
    borderButton: {
        // Border Button styling
    },
});
