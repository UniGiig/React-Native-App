import { useDispatch, useSelector } from "react-redux";
import {
    updateProfileInfo,
    updateProfileInfoIfNessacary,
} from "../../redux/reducers/authReducer";
import {
    Text,
    View,
    Alert,
    Pressable,
    Image,
    ScrollView,
    StyleSheet,
    Linking,
    ActivityIndicator,
} from "react-native";
import { memo, useEffect, useRef, useState } from "react";
import React from "react";
import {
    Ionicons,
    Foundation,
    SimpleLineIcons,
    FontAwesome,
    Entypo,
    MaterialIcons,
} from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";
import { RNS3 } from "react-native-aws3";
import constants from "../../constants/constants";
import { endpoints } from "../../api_services/endpoints";
import {
    fontSize,
    moderateScale,
    verticalScale,
} from "../../constants/responsive";
import { logoutAction } from "../../redux/action/logoutAction";
import { apiPostRequest } from "../../redux/reducers/otpDataReducer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Loader from "../../components/loader";
import { LinearGradient } from "expo-linear-gradient";
import crashlytics from "@react-native-firebase/crashlytics";
import apis from "../../api_services/apis";
import Toast from "react-native-root-toast";
import { colors } from "../../constants/colors";
import { ImageBackground } from "react-native";
import * as Updates from "expo-updates";
import { useIsFocused } from "@react-navigation/native";

const data = [
    {
        name: "Account Info",
        destination: "Account Info",
        iconUrl: <Ionicons name="person" size={24} color="red" />,
    },
    // {
    //     name: "Saved Gigs",
    //     destination: "",
    //     iconUrl: <FontAwesome name="flag" size={24} color="red" />,
    // },
    // {
    //     name: "Notification Preferences",
    //     destination: "",
    //     iconUrl: <FontAwesome name="bell" size={24} color="red" />,
    // },
    // {
    //     name: "Login & Security",
    //     destination: "",
    //     iconUrl: <Entypo name="lock" size={24} color="red" />,
    // },
    {
        name: "Data & Privacy",
        destination: "",
        url: "https://www.unigiig.com/privacy-policy",
        iconUrl: <Ionicons name="md-person-sharp" size={24} color="red" />,
    },
    {
        name: "Rate the app",
        destination: "",
        url: "https://itunes.apple.com/us/app/unigiig/id6468635934",
        iconUrl: <FontAwesome name="phone" size={24} color="red" />,
    },
    {
        name: "Support",
        destination: "",
        url: "https://www.unigiig.com/contact",
        iconUrl: <Foundation name="lightbulb" size={24} color="red" />,
    },
    {
        name: "Dev Info",
        type: "dev-info",
        destination: "",
        iconUrl: (
            <MaterialIcons
                name="perm-device-information"
                size={24}
                color="red"
            />
        ),
    },
    {
        name: "Close your account",
        destination: "Close Account",
        type: "close-account",
        iconUrl: <FontAwesome name="flag" size={24} color="red" />,
    },
];

export default function SettingsScreen({ navigation }) {
    const tokenData = useSelector(state => state.auth.tokenData);
    const token = useSelector(state => state.auth.token);
    const userId = useSelector(state => state.auth.tokenData._id);
    const name = useSelector(
        state =>
            state.auth.profileInfo?.firstName +
            " " +
            state.auth.profileInfo?.lastName
    );

    const reduxProfilePic = useSelector(
        state => state.auth.profileInfo?.profilePicture
    );
    const [tmpState, setTmpState] = useState(0);
    const [profileImageUri, setProfileImageUri] = useState(null);
    const [imageLoader, setImageLoader] = useState(false);
    const isFocused = useIsFocused();
    const [profileImage, setProfileImage] = useState(null);
    const dispatch = useDispatch();
    const dateRef = useRef(new Date());
    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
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

        // setImage({ uri: result.assets[0].uri })
    };

    // Get the image from the S3 bucket based on the user's id and set it as the profile picture if it exists
    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            setProfileImageUri("");
            dispatch(updateProfileInfoIfNessacary);
            dispatch(updateProfileInfo);
        });
        return unsubscribe;
    }, []);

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

    const closeAccount = async () => {
        apis.putApiCall(
            endpoints.closeAccount,
            { _id: userId },
            token,
            async res => {
                Toast.show("Your account successfully closed!", {
                    duration: Toast.durations.LONG,
                });
                await onlogoutPress();
            }
        );
    };

    async function onlogoutPress() {
        try {
            // await AsyncStorage.clear();
            await AsyncStorage.removeItem("UserInfo");
            dispatch(logoutAction);
        } catch (e) {
            // saving error
        }
    }

    const showAlert = () =>
        Alert.alert(
            "Are you sure you want to log out?",
            "",
            [
                {
                    text: "Confirm",
                    isPreferred: true,
                    style: "default",
                    onPress: () => onlogoutPress(),
                },
                {
                    text: "Cancel",
                    isPreferred: false,
                    style: "cancel",
                },
            ],
            {
                cancelable: true,
            }
        );

    const SettingsItem = memo(({ item }) => (
        <Pressable
            style={styles.menuItemContainer}
            onPress={() => {
                if (item?.type) {
                    if (item.type === "close-account") {
                        Alert.alert(
                            "Close Account",
                            "Are you sure you want to close your account?",
                            [
                                {
                                    text: "Cancel",
                                    onPress: () => {},
                                    style: "cancel",
                                },
                                { text: "Yes", onPress: () => closeAccount() },
                            ]
                        );
                    } else if (item.type === "dev-info") {
                        Alert.alert(
                            "Development Info",
                            `Build ${Updates.runtimeVersion} on channel ${
                                Updates.channel
                            } and are ${
                                Updates.isEmbeddedLaunch
                                    ? "on the default build"
                                    : "using update " + Updates.updateId
                            } we have a ${
                                Updates.checkAutomatically
                            }. This is ${
                                !Updates.isEmergencyLaunch && "not"
                            } an emergency launch. The build type is ${
                                process.env.EXPO_PUBLIC_CHANNEL_NAME
                            } on ${process.env.EAS_BUILD_PROFILE}``Build ${
                                Updates.runtimeVersion
                            } on channel ${Updates.channel} and are ${
                                Updates.isEmbeddedLaunch
                                    ? "on the default build"
                                    : "using update " + Updates.updateId
                            } we have a ${
                                Updates.checkAutomatically
                            }. This is ${
                                !Updates.isEmergencyLaunch && "not"
                            } an emergency launch. The build type is ${
                                process.env.EXPO_PUBLIC_CHANNEL_NAME
                            } on ${process.env.EAS_BUILD_PROFILE}`
                        );
                    }
                } else {
                    (item.destination &&
                        navigation.navigate(item.destination)) ||
                        (item.url && Linking.openURL(item.url));
                }
            }}
            hitSlop={10}
        >
            <View style={{ flexDirection: "row" }}>
                {item.iconUrl}
                <Text style={styles.menuItemText}>{item.name}</Text>
            </View>
            <SimpleLineIcons name="arrow-right" size={15} color="black" />
        </Pressable>
    ));

    const imageUrl = profileImageUri
        ? profileImageUri
        : reduxProfilePic
        ? profileImage
        : require("../../../assets/white_user.png");

    return (
        <View style={{ flex: 1 }}>
            <LinearGradient
                colors={["#F26647", "#E91B1B"]}
                style={styles.headerContainer}
            >
                <Pressable onPress={pickImage}>
                    <ImageBackground
                        style={styles.imageBackgroundContainer}
                        onLoadStart={() => setImageLoader(true)}
                        onLoadEnd={() => setImageLoader(false)}
                        imageStyle={{ borderRadius: moderateScale(150) / 2 }}
                        source={imageUrl}
                    >
                        {imageLoader && (
                            <View
                                style={{
                                    alignSelf: "center",
                                    width: moderateScale(150),
                                    height: moderateScale(150),
                                    borderRadius: moderateScale(150) / 2,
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

                    <Image
                        style={{
                            position: "relative",
                            alignSelf: "center",
                            bottom: 40,
                            right: -50,
                            width: moderateScale(40),
                            height: moderateScale(40),
                        }}
                        source={require("../../../assets/flat-color-icons_plus.png")}
                    />
                </Pressable>
                <Text style={styles.userNameTextStyle}>{name} </Text>
            </LinearGradient>
            {/* <Pressable onPress={() => crashlytics().crash()}><Text>Crash</Text></Pressable> */}
            <ScrollView style={styles.container}>
                {data.map(item => (
                    <SettingsItem item={item} key={data.indexOf(item)} />
                ))}

                <Pressable style={styles.logoutButton} onPress={showAlert}>
                    <Text style={styles.logoutButtonText}>Log Out</Text>
                </Pressable>
            </ScrollView>
            <Loader />
        </View>
    );
}

const styles = StyleSheet.create({
    userNameTextStyle: {
        color: "white",
        fontSize: fontSize(17),
        fontWeight: "700",
        marginBottom: verticalScale(20),
        alignSelf: "center",
    },
    container: {
        flex: 1,
        paddingBottom: verticalScale(50),
    },
    headerContainer: {
        zIndex: 300,
        width: "100%",
        // height: verticalScale(180),
        // paddingBottom: '10%',
        paddingVertical: verticalScale(20),
        borderBottomEndRadius: moderateScale(15),
        borderBottomStartRadius: moderateScale(15),
    },
    headerText: {
        color: "white",
        fontSize: fontSize(15),
        fontWeight: "300",
        alignSelf: "center",
        marginTop: verticalScale(30),
    },
    profileImage: {
        alignSelf: "center",
        marginTop: verticalScale(30),
        width: 100,
        height: 100,
    },
    profileName: {
        color: "white",
        fontSize: fontSize(15),
        fontWeight: "300",
        marginTop: verticalScale(20),
        alignSelf: "center",
    },
    menuItemContainer: {
        flexDirection: "row",
        marginTop: verticalScale(20),
        justifyContent: "space-between",
        width: "100%",
        alignItems: "center",
        paddingHorizontal: moderateScale(20),
    },
    menuItemText: {
        fontSize: fontSize(13),
        fontWeight: "400",
        marginLeft: moderateScale(10),
        marginTop: 4,
    },
    arrowIcon: {
        name: "arrow-right",
        size: 15,
        color: "black",
    },
    logoutButton: {
        marginTop: verticalScale(30),
        justifyContent: "center",
        width: "90%",
        height: moderateScale(50),
        alignItems: "center",
        alignSelf: "center",
        alignItems: "center",
        borderRadius: 11,
        borderWidth: 1,
        borderColor: "red",
        marginBottom: verticalScale(30),
        backgroundColor: colors.LINEAR_GRADIENT1,
    },
    logoutButtonText: {
        fontSize: fontSize(15),
        alignItems: "center",
        color: "white",
        fontWeight: "bold",
    },
    imageBackgroundContainer: {
        alignSelf: "center",
        marginTop: "10%",
        width: moderateScale(150),
        height: moderateScale(150),
    },
});
