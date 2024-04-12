// /@ts-check
import {
    Text,
    View,
    Pressable,
    ScrollView,
    StyleSheet,
    ActivityIndicator,
} from "react-native";
import { TextInput } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import constants from "../../constants/constants";
import { useDispatch, useSelector } from "react-redux";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { moderateScale } from "../../constants/responsive";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { updateProfileInfo } from "../../redux/reducers/authReducer";
import * as ImagePicker from "expo-image-picker";
import { RNS3 } from "react-native-aws3";
import { apiPostRequest } from "../../redux/reducers/otpDataReducer";
import crashlytics from "@react-native-firebase/crashlytics";
import * as ImageManipulator from "expo-image-manipulator";
import { useIsFocused } from "@react-navigation/native";
import { Image } from 'expo-image';

export default function AccountInfoScreen({ navigation }) {
    const [userData, setUserData] = useState({
        firstName: "",
        lastName: "",
        profilePicture: "",
        aboutMe: "",
        email: "",
        phoneNumber: "",
        address: "",
    });
    const [imageLoader, setImageLoader] = useState(false);
    const [profileImageUri, setProfileImageUri] = useState(null);

    const reduxProfilePic = useSelector(
        state => state.auth.profileInfo?.profilePicture
    );

    const token = useSelector(state => state.auth.token);
    const tokenData = useSelector(state => state.auth.tokenData);
    const isClient = useSelector(state => state.auth.isClient);
    const dateRef = useRef(new Date());
    const dispatch = useDispatch();
    const isFocused = useIsFocused();

    // Get the data from the API to prepopulate the fields
    useEffect(() => {
        apis.postApiCall(
            endpoints.shared.profileInfo,
            {},
            token,
            async res => {
                const item = res.data;
                setUserData({
                    firstName: item.firstName,
                    lastName: item.lastName,
                    profilePicture: item.profilePicture,
                    aboutMe: item.aboutYourSelf,
                    email: item.email,
                    phoneNumber: item.mobileNo,
                    address: item.address,
                });
            },
            err => {}
        );
    }, [token]);

    useEffect(() => {
        const fetchAndCompressImage = async () => {
            try {
                setImageLoader(true);
                const compressedImage = await ImageManipulator.manipulateAsync(
                    reduxProfilePic,
                    [{ resize: { width: 500 } }],
                    { compress: 0.1 }
                );
                setProfileImageUri({ uri: compressedImage.uri });
            } catch (error) {
                console.error("Error fetching or compressing image:", error);
            } finally {
                setImageLoader(false);
            }
        };

        if (reduxProfilePic) {
            fetchAndCompressImage();
        }
    }, [reduxProfilePic, isFocused]);

    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.01,
        });

        if (!result?.assets?.length) {
            return;
        }
        const originalUri = result.assets[0].uri;

        const compressedImage = await ImageManipulator.manipulateAsync(
            originalUri,
            [{ resize: { width: 400, height: 400 } }],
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

        crashlytics().log("Profile pic uploaded to S3");
        crashlytics().log(JSON.stringify(response.body));
        crashlytics().log(constants.aws_s3_options.accessKey);

        dispatch(
            apiPostRequest({
                endPoint: endpoints.shared.uploadProfilePic,
                data: {
                    profilePicURL: response.body.postResponse.location,
                },
                action: updateProfileInfo,
                success: () => {
                    dateRef.current = new Date();
                },
                overrideFunc: true,
            })
        );

        // setImage({ uri: result.assets[0].uri })
    };

    const updateProfile = () => {
        apis.putApiCall(
            endpoints.shared.updateProfileData,
            {
                firstName: userData.firstName,
                lastName: userData.lastName,
                // profilePicture: userData.profilePicture,
                aboutYourSelf: userData.aboutMe,
                // email: userData.email,
                // mobileNo: userData.phoneNumber,
                address: userData.address,
            },
            token,
            async res => {
                dispatch(updateProfileInfo);

                navigation.goBack();
            }
        );
    };

    const imageUrl = profileImageUri
        ? profileImageUri
        : { uri: reduxProfilePic };
    return (
        <ScrollView
            style={{
                alignSelf: "center",
                marginTop: "3%",
                paddingHorizontal: moderateScale(20),
            }}
            keyboardDismissMode="on-drag"
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets
        >
            <View style={{ justifyContent: "center" }}>
                <Pressable onPress={pickImage}>
                    {reduxProfilePic ? (
                        <Image
                            style={{
                                alignSelf: "center",
                                width: moderateScale(150),
                                height: moderateScale(150),
                                borderRadius: moderateScale(150) / 2,
                            }}
                            onLoadStart={() => setImageLoader(true)}
                            onLoadEnd={() => setImageLoader(false)}
                            source={imageUrl}
                        />
                    ) : (
                        <Image
                            source={require("../../../assets/white_user.png")}
                            style={{
                                alignSelf: "center",
                                width: moderateScale(150),
                                height: moderateScale(150),
                                borderRadius: moderateScale(150) / 2,
                            }}
                        >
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
                        </Image>
                    )}
                    <Image
                        style={{
                            position: "relative",
                            alignSelf: "center",
                            bottom: 40,
                            right: -55,
                            width: moderateScale(30),
                            height: moderateScale(30),
                        }}
                        source={require("../../../assets/flat-color-icons_plus.png")}
                    />
                </Pressable>
            </View>
            <Text style={styles.textStyle}>First Name</Text>
            <TextInput
                style={styles.textInput}
                // placeholder="William"
                placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                onChangeText={name => {
                    setUserData({
                        ...userData,
                        firstName: name,
                    });
                }}
                value={userData.firstName}
                autoComplete="given-name"
            />

            <Text style={styles.textStyle}>Last Name</Text>
            <TextInput
                style={styles.textInput}
                // placeholder="Jones"
                placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                onChangeText={name => {
                    setUserData({
                        ...userData,
                        lastName: name,
                    });
                }}
                value={userData.lastName}
                autoComplete="family-name"
            />

            {!isClient && (
                <>
                    <Text style={styles.textStyle}>About Me</Text>
                    <TextInput
                        style={{
                            height: 143,
                            borderRadius: 8,
                            borderWidth: 1,
                            borderStyle: "solid",
                            borderColor: "rgba(0, 0, 0, 0.22)",
                            marginTop: 3,
                            paddingLeft: 15,
                        }}
                        placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                        multiline={true}
                        onChangeText={aboutMe => {
                            setUserData({
                                ...userData,
                                aboutMe,
                            });
                        }}
                        value={userData.aboutMe}
                    />

                    <Text style={styles.textStyle}>Email Address</Text>
                    <TextInput
                        style={styles.textInput}
                        placeholder="jsmith@example.com"
                        placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                        onChangeText={email => {
                            setUserData({
                                ...userData,
                                email,
                            });
                        }}
                        value={userData.email}
                        inputMode="email"
                        autoComplete="email"
                        editable={false}
                    />
                </>
            )}

            <Text style={styles.textStyle}>Phone Number</Text>
            <TextInput
                style={[styles.textInput, styles.disabledTextInput]}
                // placeholder="+1 4343 0054"
                placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                onChangeText={phoneNumber => {
                    setUserData({
                        ...userData,
                        phoneNumber,
                    });
                }}
                value={userData.phoneNumber}
                inputMode="tel"
                autoComplete="tel"
                editable={false}
            />

            <Text style={styles.textStyle}>Address</Text>
            <GooglePlacesAutocomplete
                enablePoweredByContainer={false}
                query={{ key: constants.googleAPIKey, language: "en" }} // that is Aarav's API token
                onPress={(data, detail) => {
                    setUserData({
                        ...userData,
                        address: data.description,
                    });
                }}
                // placeholder="34 Street Nela, USA"
                textInputProps={{
                    placeholderTextColor: "rgba(0, 0, 0, 0.45)",
                    value: userData.address,
                    defaultValue: userData.address,
                    onChangeText: address => {
                        setUserData({
                            ...userData,
                            address,
                        });
                    },
                }}
                styles={{
                    textInput: {
                        ...styles.textInput,
                        backgroundColor: "transparent",
                    },
                }}
            />

            <Pressable
                style={{
                    paddingTop: 15,
                    width: 319,
                    height: 58,
                    backgroundColor: "#F26647",

                    alignItems: "center",
                    borderRadius: 11,
                    marginTop: 20,
                    marginBottom: 25,
                }}
                onPress={updateProfile}
            >
                <Text
                    style={{
                        fontSize: 25,
                        fontWeight: "600",
                        alignItems: "center",
                        color: "white",
                    }}
                >
                    Update
                </Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    textStyle: {
        color: "#E91B1B",
        fontSize: 14,
        fontWeight: "500",
        lineHeight: 34,
        letterSpacing: 0.14,
    },
    textInput: {
        height: 53,
        borderRadius: 8,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(0, 0, 0, 0.22)",
        marginTop: 2,
        marginBottom: 8,
        paddingLeft: 15,
    },
    disabledTextInput: {
        backgroundColor: "rgba(25, 25, 25, .05)",
    },
});
