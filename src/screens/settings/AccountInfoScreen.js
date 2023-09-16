import { Text, View, Pressable, Image, ScrollView, StyleSheet } from "react-native";
import { TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import constants from "../../constants/constants";
import { useSelector } from "react-redux";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { moderateScale } from "../../constants/responsive";

export default function AccountInfoScreen({ navigation }) {
    const [userData, setUserData] = useState({})
    const token = useSelector(state => state.auth.token);
    const isClient = useSelector(state => state.auth.isClient);

    // Get the data from the API to prepopulate the fields
    useEffect(() => {
        apis.postApiCall(endpoints.shared.profileInfo, {}, token, async (res) => {
            console.log('profile info');
            console.log(res.data);
            const item = res.data;
            setUserData({
                firstName: item.firstName,
                lastName: item.lastName,
                profilePicture: item.profilePicture,
                aboutMe: item.aboutYourSelf,
                email: item.email,
                phoneNumber: item.mobileNo,
                address: item.address
            })
        })
    }, [token])

    const updateProfile = () => {
        apis.putApiCall(endpoints.shared.updateProfileData, {
            firstName: userData.firstName,
            lastName: userData.lastName,
            // profilePicture: userData.profilePicture,
            aboutYourSelf: userData.aboutMe,
            // email: userData.email,
            // mobileNo: userData.phoneNumber,
            // address: userData.address
        }, token, async (res) => {
            console.log(res.data.data);
            navigation.goBack();
        })
    }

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
                <Image
                    style={{
                        alignSelf: "center",
                        width: moderateScale(187),
                        height: moderateScale(187),
                        borderRadius: moderateScale(187) / 2,
                    }}
                    source={
                        userData.profilePicture
                            ? { uri: userData.profilePicture }
                            : constants.defaultProfilePic
                    }
                />
                <Pressable>
                    <Image
                        style={{
                            position: "relative",
                            alignSelf: "center",
                            bottom: 40,
                            right: -55,
                            width: moderateScale(40),
                            height: moderateScale(40),
                        }}
                        source={require("../../../assets/flat-color-icons_plus.png")}
                    />
                </Pressable>
            </View>
            <Text style={styles.textStyle}>First Name</Text>
            <TextInput
                style={styles.textInput}
                placeholder="William"
                placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                onChangeText={(name) => {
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
                placeholder="Jones"
                placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                onChangeText={(name) => {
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
                        onChangeText={(aboutMe) => {
                            setUserData({
                                ...userData,
                                aboutMe,
                            });
                        }}
                        value={userData.aboutMe}
                    />
                </>
            )}

            <Text style={styles.textStyle}>Email Address</Text>
            <TextInput
                style={styles.textInput}
                placeholder="jsmith@example.com"
                placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                onChangeText={(email) => {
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

            <Text style={styles.textStyle}>Phone Number</Text>
            <TextInput
                style={styles.textInput}
                placeholder="+1 4343 0054"
                placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                onChangeText={(phoneNumber) => {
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
            <TextInput
                style={styles.textInput}
                placeholder="34 Street Nela, USA"
                placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                onChangeText={(address) => {
                    setUserData({
                        ...userData,
                        address,
                    });
                }}
                value={userData.address}
            />

            <Pressable
                style={{
                    paddingTop: 15,
                    width: 319,
                    height: 58,
                    backgroundColor: "#F26647",

                    alignItems: "center",
                    borderRadius: 11,
                    marginTop: 50,
                    marginBottom: 25,
                }}
                onPress={updateProfile}
            >
                <Text
                    style={{
                        fontSize: 25,
                        fontWeight: 600,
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
        color: '#E91B1B',
        fontSize: 14,
        fontWeight: 500,
        lineHeight: 34,
        letterSpacing: 0.14,
        marginTop: 19
    },
    textInput: {
        height: 53,
        borderRadius: 8,
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(0, 0, 0, 0.22)",
        marginTop: 3,
        paddingLeft: 15
    }
})