import { useCallback, useMemo, useState } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    Image,
    ScrollView,
    Alert,
    StyleSheet,
    ActivityIndicator,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { boringApiPostRequest } from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import constants from "../../constants/constants";
import { colors } from "../../constants/colors";
import { fontSize } from "../../constants/responsive";
import {
    updatePastGigs,
    updateScheduledGigs,
} from "../../redux/reducers/clientDataReducer";

export default function RateScreen({
    route: {
        params: { gigId, student },
    },
    navigation,
}) {
    const dispatch = useDispatch();
    const list = [1, 2, 3, 4, 5];
    const [stars, setStars] = useState(0);
    const token = useSelector(state => state.auth.token);
    const [review, setReview] = useState("");
    const [modalVisible, setModalVisible] = useState(false);
    const [loader, setLoader] = useState(false);

    const rateGig = () => {
        setLoader(true);
        boringApiPostRequest({
            endPoint: endpoints.client.rate,
            token,
            data: {
                rating: stars,
                review,
                studentId: student._id,
                gigId,
            },
            success: () => {
                // Alert.alert('Success', 'You have successfully rated the student')
                // navigation.navigate('MyGigs')
                dispatch(updateScheduledGigs);
                dispatch(updatePastGigs);
                setModalVisible(true);
                setLoader(false);
            },
            failure: () => {
                setLoader(false);
            },
        });
    };

    const dynamicStars = useCallback(
        () => (
            <View
                style={{
                    flexDirection: "row",
                    paddingHorizontal: "1%",
                    justifyContent: "space-between",
                    marginTop: "10%",
                    alignSelf: "center",
                }}
            >
                {list.map((key, index) => (
                    <Pressable onPress={() => setStars(index + 1)} key={key}>
                        <AntDesign
                            name="star"
                            size={38}
                            color={stars > index ? "red" : "grey"}
                        />
                    </Pressable>
                ))}
            </View>
        ),
        [stars]
    );

    const staticStars = useCallback(
        () => (
            <View
                style={{
                    flexDirection: "row",
                    paddingHorizontal: "1%",
                    justifyContent: "space-between",
                    marginTop: "10%",
                    alignSelf: "center",
                }}
            >
                {list.map((key, index) => (
                    <AntDesign
                        name="star"
                        size={38}
                        color={stars > index ? "red" : "grey"}
                    />
                ))}
            </View>
        ),
        [stars]
    );

    return (
        <>
            <ScrollView>
                <View
                    style={{
                        marginLeft: "15%",
                        marginRight: "15%",
                        marginTop: "10%",
                        textAlign: "center",
                    }}
                >
                    <Image
                        source={
                            student?.profilePicture
                                ? { uri: student?.profilePicture }
                                : constants.defaultProfilePic
                        }
                        style={{ alignSelf: "center" }}
                    />

                    <Text
                        style={{
                            fontSize: 17,
                            fontFamily: "Poppins",
                            lineHeight: 34,
                            color: "#263238",
                            marginTop: "10%",
                            textAlign: "center",
                        }}
                    >
                        Please rate {student?.firstName} {student?.lastName} for
                        their service provided
                    </Text>

                    {dynamicStars()}

                    <Text
                        style={{
                            fontSize: 15,
                            fontFamily: "Poppins",
                            marginTop: "20%",
                            lineHeight: 19.5,
                        }}
                    >
                        Comments
                    </Text>

                    <TextInput
                        style={{
                            alignSelf: "center",
                            width: 317,
                            height: 192,
                            borderRadius: 8,
                            borderWidth: 1,
                            borderStyle: "solid",
                            borderColor: "rgba(0, 0, 0, 0.22)",
                            marginTop: 15,
                        }}
                        placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                        multiline={true}
                        onChangeText={setReview}
                        value={review}
                    />
                    <Pressable
                        style={{
                            width: "80%",
                            height: 58,
                            backgroundColor: "rgba(238, 75, 27, 1)",
                            alignSelf: "center",
                            alignItems: "center",
                            borderRadius: 11,
                            marginTop: "5%",
                            marginBottom: 25,
                        }}
                        onPress={rateGig}
                    >
                        <LinearGradient
                            colors={["#F26647", "#E91B1B"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={[styles.baseSelector]}
                        >
                            {loader ? (
                                <ActivityIndicator
                                    size={"small"}
                                    color={"#FFF"}
                                    style={{ alignSelf: "center" }}
                                />
                            ) : (
                                <Text style={[styles.buttonTxt]}>Submit</Text>
                            )}
                        </LinearGradient>
                        {/* <Text
                            style={{
                                fontSize: fontSize(15),
                                alignItems: "center",
                                color: "#FFF",
                                fontFamily: "PoppinsBold",
                            }}
                        >
                            Submit
                        </Text> */}
                    </Pressable>
                </View>
            </ScrollView>
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(!modalVisible)}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={[styles.modalText, styles.modalTitleText]}>
                            Thanks for your review
                        </Text>
                        <Text style={styles.modalText}>
                            People rely on great reviews like yours to find the
                            best services to go.
                        </Text>

                        <Image
                            source={
                                student?.profilePicture
                                    ? { uri: student?.profilePicture }
                                    : constants.defaultProfilePic
                            }
                        />

                        {staticStars()}

                        <Text
                            style={{
                                marginTop: "3%",
                                fontFamily: "Poppins",
                                fontSize: fontSize(15),
                            }}
                        >
                            {stars + ".0"}
                        </Text>
                        <Text style={{ textAlign: "center" }}>{review}</Text>

                        <Pressable
                            onPress={() => {
                                setModalVisible(false);
                                navigation.reset({
                                    index: 0,
                                    routes: [
                                        {
                                            name: "Home Stack",
                                        },
                                    ],
                                });
                            }}
                            style={{ marginTop: "5%" }}
                        >
                            <LinearGradient
                                {...colors.LINEAR_GRADIENT}
                                style={styles.buttonCancel}
                            >
                                <Text style={styles.textStyle}>
                                    Back to home
                                </Text>
                            </LinearGradient>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 22,
        backgroundColor: colors.MODAL_BG,
    },
    modalView: {
        margin: 20,
        backgroundColor: "white",
        borderRadius: 20,
        padding: 35,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    submitRating: {
        backgroundColor: "##F26647",
        borderRadius: 10,
        padding: 10,
        elevation: 2,
    },
    buttonCancel: {
        backgroundColor: "red",
        borderRadius: 10,
        padding: 10,
        elevation: 2,
    },
    textStyle: {
        color: "white",
        fontFamily: "PoppinsSemiBold",
        textAlign: "center",
    },
    modalText: {
        marginBottom: 10,
        textAlign: "center",
    },
    modalTitleText: {
        fontSize: 20,
        fontFamily: "PoppinsSemiBold",
    },
    baseSelector: {
        borderRadius: 12,
        height: "100%",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    buttonTxt: {
        color: "#FFF",
        lineHeight: 28,
        fontSize: 18,
        fontFamily: "PoppinsSemiBold",
    },
});
