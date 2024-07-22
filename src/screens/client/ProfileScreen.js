import { useEffect, useState } from "react";

import {
    Text,
    View,
    Image,
    FlatList,
    Alert,
    StyleSheet,
    Platform,
    Pressable,
    Linking,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { useSelector } from "react-redux";
import apis, { boringApiPostRequest } from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import constants from "../../constants/constants";
import { colors } from "../../constants/colors";

export default function ProfileScreen({
    route: {
        params: { userId },
    },
}) {
    const token = useSelector(state => state.auth.token);

    const [data, setData] = useState({});

    const [ratings, setRatings] = useState([]);

    useEffect(() => {
        boringApiPostRequest({
            endPoint: endpoints.shared.profileInfo + "?userId=" + userId,
            data: {},
            token,
            success: data => {
                setData({
                    ...data,
                    name: data.firstName + " " + data.lastName,
                    stars: data.averageRating,
                    description: data.aboutYourSelf,
                });
            },
        });
        apis.getApiCall(
            endpoints.student.ratings.getAll,
            userId,
            token,
            data => {
                setRatings(data.data.data.data);
            },
            err => {}
        );

        // console.log(data);
    }, [userId]);

    return (
        <View style={{ flex: 1, backgroundColor: colors.BACKGROUND }}>
            <FlatList
                data={ratings}
                ListHeaderComponent={() => (
                    <Header data={data} ratings={ratings} />
                )}
                renderItem={({ item }) => {
                    return <Profile data={item} />;
                }}
                contentContainerStyle={{
                    backgroundColor: colors.BACKGROUND,
                    paddingHorizontal: 15,
                    paddingBottom: 40,
                }}
            />
        </View>
    );
}

const Header = ({ data, ratings }) => {

    const openLinkedInProfile = () => {
        Linking.canOpenURL(data.linkedInURL)
        .then(() => {
            Linking.openURL(data.linkedInURL)
        })
        .catch(err => {
            console.log(err);
        });
    }

    return (
        <>
            <Image
                source={
                    data.profilePicture
                        ? { uri: data.profilePicture }
                        : constants.defaultProfilePic
                }
                style={styles.profilePicture}
            />

            <Text style={styles.studentName}>{data.name}</Text>

            <View style={{ flexDirection: "row", alignSelf: "center" }}>
                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <Path
                        d="M21.984 10.723l-4.228 3.69 1.267 5.494a1.5 1.5 0 01-2.235 1.626l-4.792-2.907-4.781 2.907a1.5 1.5 0 01-2.235-1.626l1.265-5.488-4.23-3.696a1.5 1.5 0 01.855-2.63l5.574-.483 2.176-5.19a1.496 1.496 0 012.76 0l2.182 5.19 5.573.483a1.5 1.5 0 01.854 2.63h-.005z"
                        fill="#E91B1B"
                    />
                </Svg>

                <Text style={styles.averageRating}>
                    {" "}
                    {Math.round(data.stars * 10) / 10 || "0"}
                </Text>
            </View>
            <Text style={styles.aboutMe}>About Me</Text>

            <Text style={styles.aboutMeTxt}>{data.description || ""}</Text>

            <Text style={styles.linkedIn}>LinkedIn</Text>

            <Pressable style={styles.linkedInURL} onPress={openLinkedInProfile}>
                <Text >{data.linkedInURL || ""}</Text>
            </Pressable>
         
            <Text style={styles.noOfReview}>Reviews({ratings.length})</Text>
        </>
    )
};

function Profile({ data: contents }) {
    return (
        <View style={styles.reviewContainer}>
            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 15,
                }}
            >
                <Image
                    source={
                        contents.client?.profilePicture
                            ? {
                                  uri: contents.client?.profilePicture,
                              }
                            : constants.defaultProfilePic
                    }
                    style={{
                        width: 22,
                        height: 22,
                        borderRadius: 100,
                    }}
                />
                <Text style={styles.userNameTxt}>
                    {contents?.client?.firstName} {contents?.client?.lastName}
                </Text>
            </View>
            <Text style={styles.reviewTxt}>{contents?.gigs?.title}</Text>

            <View style={styles.ratingContainer}>
                {contents?.rating?.length ? (
                    <View
                        style={{ flexDirection: "row", alignItems: "center" }}
                    >
                        {Array(Number(contents.rating))
                            .fill(0)
                            .map(_ => (
                                <Image
                                    source={require("../../../assets/Vector.png")}
                                    style={styles.star}
                                />
                            ))}
                    </View>
                ) : null}
                <Text style={styles.ratingTxt}>{contents.rating}.0</Text>
                <Text style={{ marginHorizontal: 10 }}>|</Text>
                <Text style={styles.createDate}>
                    {new Date(contents.createdAt).toLocaleString()}
                </Text>
            </View>
            <Text style={styles.description}>{contents.review}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    profilePicture: {
        width: 97,
        height: 97,
        borderRadius: 100,
        alignSelf: "center",
        marginTop: "6%",
    },
    studentName: {
        color: "#000",
        fontFamily: "PoppinsSemiBold",
        fontSize: 19,
        lineHeight: 24,
        letterSpacing: -0.114,
        alignSelf: "center",
        marginTop: "4%",
    },
    averageRating: {
        color: "#000",
        fontFamily: "Poppins",
        fontSize: 19,
        letterSpacing: -0.114,
    },
    aboutMe: {
        color: "#000",
        fontFamily: "PoppinsSemiBold",
        fontSize: 15,
        lineHeight: 24,
        letterSpacing: -0.09,
        marginTop: 30,
        marginBottom: 8,
    },
    aboutMeTxt: {
        width: "100%",
        color: "rgba(0,0,0,0.91)",
        fontFamily: "Poppins",
        fontSize: 14,
        lineHeight: 24,
        letterSpacing: -0.084,
    },
    linkedIn: {
        color: "#000",
        fontFamily: "PoppinsSemiBold",
        fontSize: 15,
        lineHeight: 24,
        letterSpacing: -0.09,
        marginTop: 30,
        marginBottom: 8,
    },
    linkedInURL: {
        width: "100%",
        color: "rgba(0,0,0,0.91)",
        fontFamily: "Poppins",
        fontSize: 14,
        lineHeight: 24,
        letterSpacing: -0.084,
    },
    noOfReview: {
        color: "#000",
        fontFamily: "PoppinsSemiBold",
        fontSize: 17,
        lineHeight: 24,
        letterSpacing: -0.102,
        marginVertical: 8,
    },
    reviewContainer: {
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.14,
                shadowRadius: 11,
            },
            android: { elevation: 11 },
        }),
        width: "100%",
        borderRadius: 7,
        backgroundColor: colors.BACKGROUND,
        boxShadow: "rgba(0,0,0,0.12)",
        alignSelf: "center",
        marginTop: 10,
        padding: 15,
    },
    reviewTxt: {
        color: "#000",
        fontFamily: "PoppinsSemiBold",
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: -0.096,
    },
    ratingContainer: {
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        marginVertical: 10,
    },
    star: {
        width: 15,
        height: 14,
        marginRight: 6,
    },
    ratingTxt: {
        color: "#000",
        fontFamily: "Poppins",
        fontSize: 14,
        lineHeight: 24,
        letterSpacing: -0.084,
    },
    createDate: {
        color: "#000",
        fontFamily: "Poppins",
        fontSize: 10,
        lineHeight: 24,
        letterSpacing: -0.078,
    },
    description: {
        width: "100%",
        color: "rgba(0,0,0,0.91)",
        fontFamily: "Poppins",
        fontSize: 14,
        lineHeight: 24,
        letterSpacing: -0.084,
    },
    userNameTxt: {
        fontSize: 12,
        marginLeft: 10,
    },
});
