import { useEffect, useState } from "react";
import { Text, View, Image, FlatList, Alert } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useSelector } from "react-redux";
import apis, { boringApiPostRequest } from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import constants from "../../constants/constants";

export default function ProfileScreen({
    route: {
        params: { userId },
    },
}) {
    const sample_data = {
        name: "Miekie K.",
        stars: "5.0",
        description:
            "Lorem ipsum dolor sit amet consectetur. Cum viverra turpis elementum curabitur cursus sed vitae sed viverra. Molestie in viverra senectus sodales enim. Molestie est eu leo urna arcu gravida. Morbi adipiscing feugiat diam sed et adipiscing. Aenean nunc scelerisque tellus neque felis. Mattis suscipit habitant pellentesque mauris.",
    };

    const token = useSelector(state => state.auth.token);

    const [data, setData] = useState({});

    const sample_ratings = [
        {
            description: "Need a birthday planner help",
            stars: "0.0",
            date: "19 June 2023",
            details:
                "Lorem ipsum dolor sit amet consectetur. Cim viverra turpis elementum curabitur cursus sed vitae sed viverra.",
        },
        {
            description: "Need a shopping helper for me",
            stars: "0.0",
            date: "3 June 2023",
            details:
                "Lorem ipsum dolor sit amet consectetur. Cim viverra turpis elementum curabitur cursus sed vitae sed viverra.",
        },
    ];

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
            }
        );
    }, [userId]);

    return (
        <>
            <FlatList
                data={ratings}
                ListHeaderComponent={() => (
                    <Header data={data} ratings={ratings} />
                )}
                renderItem={({ item }) => {
                    return <Profile data={item} />;
                }}
            />
        </>
    );
}

const Header = ({ data, ratings }) => (
    <>
        <Image
            source={
                data.profilePicture
                    ? { uri: data.profilePicture }
                    : constants.defaultProfilePic
            }
            style={{
                width: 97,
                height: 97,
                borderRadius: 97,
                alignSelf: "center",
                marginTop: "6%",
            }}
        />

        <Text
            style={{
                color: "#000",
                fontFamily: "Poppins",
                fontSize: 19,
                fontStyle: "normal",
                fontWeight: "700",
                lineHeight: 24,
                letterSpacing: -0.114,
                alignSelf: "center",
                marginTop: "4%",
            }}
        >
            {data.name}
        </Text>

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

            <Text
                style={{
                    color: "#000",
                    fontFamily: "Poppins",
                    fontSize: 19,
                    fontStyle: "normal",
                    fontWeight: "700",
                    letterSpacing: -0.114,
                }}
            >
                {" "}
                {Math.round(data.stars * 10) / 10 || "0"}
            </Text>
        </View>
        <Text
            style={{
                color: "#000",
                fontFamily: "Poppins",
                fontSize: 15,
                fontStyle: "normal",
                fontWeight: "700",
                lineHeight: 24,
                letterSpacing: -0.09,
                marginLeft: "10%",
                marginTop: "5%",
            }}
        >
            About Me
        </Text>

        <Text
            style={{
                width: "80%",
                color: "rgba(0,0,0,0.91)",
                fontFamily: "Poppins",
                fontSize: 14,
                fontStyle: "normal",
                fontWeight: "400",
                lineHeight: 24,
                letterSpacing: -0.084,
                marginLeft: "10%",
                // marginTop: "3%"
            }}
        >
            {data.description || "No Data Found"}
        </Text>

        <Text
            style={{
                color: "#000",
                fontFamily: "Poppins",
                fontSize: 17,
                fontStyle: "normal",
                fontWeight: "700",
                lineHeight: 24,
                letterSpacing: -0.102,
                marginLeft: "10%",
                marginTop: "3%",
            }}
        >
            Reviews({ratings.length})
        </Text>
    </>
);

function Profile({ data: contents }) {
    return (
        <View
            style={{
                ...Platform.select({
                    ios: {
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: 0.14,
                        shadowRadius: 11,
                    },
                    android: { elevation: 11 },
                }),
                width: 335,
                height: 151,
                borderRadius: 7,
                backgroundColor: "#FFF",
                boxShadow: "rgba(0,0,0,0.12)",
                alignSelf: "center",
                marginTop: "5%",
            }}
        >
            <Text
                style={{
                    color: "#000",
                    fontFamily: "Poppins",
                    fontSize: 16,
                    fontStyle: "normal",
                    fontWeight: "700",
                    lineHeight: 24,
                    letterSpacing: -0.096,
                    marginLeft: "4%",
                    marginTop: "4%",
                }}
            >
                {contents.description}
            </Text>

            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-around",
                    alignItems: "center",
                }}
            >
                {contents?.rating?.length ? (
                    <View style={{ flexDirection: "row" }}>
                        {Array(Number(contents.rating))
                            .fill(0)
                            .map(_ => (
                                <Image
                                    source={require("../../../assets/Vector.png")}
                                    style={{
                                        width: 15,
                                        height: 14,
                                        marginLeft: "4%",
                                        marginTop: "2%",
                                    }}
                                />
                            ))}
                    </View>
                ) : null}

                <Text
                    style={{
                        color: "#000",
                        fontFamily: "Poppins",
                        fontSize: 14,
                        fontStyle: "normal",
                        fontWeight: "700",
                        lineHeight: 24,
                        letterSpacing: -0.084,
                    }}
                >
                    {contents.rating}.0
                </Text>

                <Text
                    style={{
                        color: "#000",
                        fontFamily: "Poppins",
                        fontSize: 13,
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: 24,
                        letterSpacing: -0.078,
                    }}
                >
                    | {new Date(contents.createdAt).toLocaleString()}
                </Text>
            </View>
            <Text
                style={{
                    width: 319,
                    height: 72,
                    color: "rgba(0,0,0,0.91)",
                    fontFamily: "Poppins",
                    fontSize: 14,
                    fontStyle: "normal",
                    fontWeight: "400",
                    lineHeight: 24,
                    letterSpacing: -0.084,
                    marginLeft: "4.5%",
                    marginTop: "1%",
                }}
            >
                {contents.review}
            </Text>
        </View>
    );
}
