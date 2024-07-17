import { useEffect, useState } from "react";
import {
    Text,
    View,
    ScrollView,
    Pressable,
    TouchableOpacity,
    Alert,
    Modal,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { useDispatch, useSelector } from "react-redux";
import { subtractDateAndFormat } from "../../utils/date";
import {
    apply,
    capitalizeFirstLetter,
    chat,
    createChatThreadIfNessacaryThunk,
    validateUserSetup,
} from "../../utils/handleSetup";
import { updateGigsIfNecessary } from "../../redux/reducers/studentDataReducer";
import { fontSize, moderateScale } from "../../constants/responsive";
import useGlobalState from "../../../StateContext";
import { Entypo } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../constants/colors";

export default function ViewGigStudent({ route, navigation }) {
    const data = JSON.parse(route.params);
    const showAddress = data?.isShowLocation && data?.address?.length > 0;
    const showDate = !data?.isDateTimeFlexible;
    const dispatch = useDispatch();
    const authData = useSelector(state => state.auth);
    const [, setChatFunction] = useGlobalState();
    const [modalVisible,setModalVisible] = useState(false)

    const { isUserApplied, isUserCancelled } = data



    useEffect(() => {
        dispatch(updateGigsIfNecessary);
    }, []);

    const AddressView = () => {
        return (
            <View>
                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 19 19"
                    fill="none"
                    style={{ marginTop: "4%" }}
                >
                    <Path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                        fill="#000"
                    />
                </Svg>
                <Text
                    style={{
                        color: "#263238",
                        fontFamily: "Poppins",
                        fontSize: 15,
                        lineHeight: 34,
                        letterSpacing: 0.13,
                        marginLeft: "13%",
                        marginTop: "-10%",
                    }}
                >
                    {data.address}
                </Text>
            </View>
        );
    };

    return (
        <>
            <ScrollView
                style={{ flex: 1, marginHorizontal: "8%", marginBottom: 20 }}
                showsVerticalScrollIndicator={false}
            >
                <Text
                    style={{
                        width: moderateScale(289),
                        color: "#000",
                        fontFamily: "PoppinsSemiBold",
                        fontSize: fontSize(18),
                        letterSpacing: -0.102,
                        marginTop: "6%",
                    }}
                >
                    {data.title}
                </Text>

                <Text
                    style={{
                        color: "#000",
                        fontFamily: "Poppins",
                        fontSize: 18,
                        lineHeight: 34,
                        letterSpacing: 0.13,
                    }}
                >
                    {/* {subtractDateAndFormat(new Date(new Date(data.createdAt).getTime() + 1000 * 60 * 60 * 24 * 15), new Date()) > 0 */}
                    {/* ? "Expires in " + */}
                    {/* subtractDateAndFormatNoNegative( */}
                    {/* new Date(new Date(data.createdAt).getTime() + 1000 * 60 * 60 * 24 * 15), */}
                    {/* new Date() */}
                    {/* ) */}
                    {/* : "Expired"} */}
                </Text>

                <View style={{ flexDirection: "row" }}>
                    <Text
                        style={{
                            fontFamily: "PoppinsBold",
                            fontSize: 15,
                            lineHeight: 34,
                            letterSpacing: 0.16,
                            color: "rgba(237.5, 64.5, 49, 1)",
                        }}
                    >
                        ${data.price}/hr
                    </Text>

                    {data?.duration ? (
                        <Text style={styles.duration}>
                            {"  "}| {data?.duration}
                        </Text>
                    ) : data?.recurringType === "onetime" &&
                    !data?.isDateTimeFlexible ? (
                        <Text style={styles.duration}>
                            {"  "}|{"  "}
                            {subtractDateAndFormat(
                                new Date(data.endDateTime),
                                new Date(data.dateTime)
                            )}
                        </Text>
                    ) : null}
                </View>

                {data?.recurringType ? (
                    <View>
                        <Entypo
                            name="cycle"
                            size={22}
                            color="black"
                            style={{ marginTop: "4%" }}
                        />

                        <Text
                            style={{
                                color: "#263238",
                                fontFamily: "Poppins",
                                fontSize: 15,
                                lineHeight: 34,
                                letterSpacing: 0.13,
                                marginLeft: "13%",
                                marginTop: "-8%",
                            }}
                        >
                            {capitalizeFirstLetter(data?.recurringType)}
                        </Text>
                    </View>
                ) : undefined}

                {showDate && (
                    <View style={styles.bottom_item_group}>
                        <Svg width={24} height={24} viewBox="0 0 17 17" fill="none">
                            <Path
                                d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                                fill="#000"
                            />
                        </Svg>

                        <Text
                            style={{
                                color: "#263238",
                                fontFamily: "Poppins",
                                fontSize: 15,
                                lineHeight: 34,
                                letterSpacing: 0.13,
                                marginLeft: "5%",
                            }}
                        >
                            {new Date(data.dateTime).toLocaleDateString({
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </Text>
                    </View>
                )}

                {showDate && (
                    <View style={styles.bottom_item_group}>
                        <Svg width={24} height={24} viewBox="0 0 19 19" fill="none">
                            <Path
                                d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
                                fill="#000"
                            />
                        </Svg>

                        <Text
                            style={{
                                color: "#263238",
                                fontFamily: "Poppins",
                                fontSize: 15,
                                lineHeight: 34,
                                letterSpacing: 0.13,
                                marginLeft: "5%",
                            }}
                        >
                            {new Date(data.dateTime).toLocaleTimeString(undefined, {
                                hour: "numeric",
                                minute: "numeric",
                                dayPeriod: "short",
                            })}
                        </Text>
                    </View>
                )}

                {showAddress ? <AddressView /> : null}

                <View>
                    <Entypo
                        name="user"
                        size={20}
                        color="black"
                        style={{ marginTop: "4%" }}
                    />

                    <Text
                        style={{
                            color: "#263238",
                            fontFamily: "Poppins",
                            fontSize: 15,
                            lineHeight: 34,
                            letterSpacing: 0.13,
                            marginLeft: "13%",
                            marginTop: "-8%",
                        }}
                    >
                        Posted by {data.client.firstName} {data.client.lastName}
                    </Text>
                </View>

                {data.isVirtual && (
                    <Text
                        style={{
                            color: "#263238",
                            fontFamily: "Poppins",
                            fontSize: 15,
                            letterSpacing: 0.13,
                            marginTop: "5%",
                        }}
                    >
                        <Entypo name="browser" size={20} color="black" />
                        {"     "}
                        Virtual
                    </Text>
                )}

                {data.isInPerson && (
                    <Text
                        style={{
                            color: "#263238",
                            fontFamily: "Poppins",
                            fontSize: 15,
                            letterSpacing: 0.13,
                            marginTop: "5%",
                        }}
                    >
                        <Entypo name="users" size={20} color="black" />
                        {"     "}
                        In Person
                    </Text>
                )}

                <Text
                    style={{
                        color: "#000",
                        fontFamily: "PoppinsBold",
                        fontSize: 15,
                        lineHeight: 34,
                        letterSpacing: 0.12,
                        marginTop: "5%",
                    }}
                >
                    Gig Description
                </Text>
                <Text
                    style={{
                        width: 319,
                        color: "rgba(0,0,0,0.91)",
                        fontFamily: "Poppins",
                        fontSize: 15,
                        lineHeight: 24,
                        letterSpacing: -0.084,
                        marginTop: "2%",
                    }}
                >
                    {data.description}
                </Text>

                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                    }}
                >
                    <TouchableOpacity
                        onPress={() => {
                            if (data.applyStatus === "completed") {
                                Alert.alert("Sorry, you can't apply to a past gig");
                            } else if (data?.applyStatus === "scheduled") {
                                Alert.alert("This gig is already scheduled");
                            } else if (data?.isUserApplied) {
                                Alert.alert(
                                    "You have already applied for this gig"
                                );
                            }
                            else if(isUserCancelled){
                                setModalVisible(true)
                            }
                            else {
                                validateUserSetup(
                                    apply(data),
                                    navigation,
                                    authData,
                                    dispatch
                                );
                            }
                        }}
                        style={{ marginTop: "5%", width: "45%" }}
                    >
                        <LinearGradient
                            colors={["#F26647", "#E91B1B"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={[styles.baseSelector]}
                        >
                            <Text style={[styles.applyText]}>{ isUserApplied ? 'Applied' : 'Apply' }</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => {
                            const chatFinish = () =>
                                dispatch(
                                    createChatThreadIfNessacaryThunk(
                                        data._id,
                                        data,
                                        data.title,
                                        data.client._id,
                                        {
                                            name:
                                                data.client.firstName +
                                                " " +
                                                data.client.lastName,
                                            profilePicture:
                                                data.client.profilePicture,
                                            pushNotificationKey:
                                                data?.client?.pushNotificationKey,
                                        }
                                    )
                                );
                            validateUserSetup(
                                chat(
                                    data._id,
                                    data,
                                    data.client._id,
                                    data.title,
                                    data.client.firstName +
                                        " " +
                                        data.client.lastName,
                                    false,
                                    data.client.pushNotificationKey
                                ),
                                navigation,
                                authData,
                                dispatch,
                                chatFinish
                            );
                            setChatFunction(chatFinish);
                        }}
                        style={{ marginTop: "5%", width: "45%" }}
                    >
                        <View
                            style={[
                                styles.baseSelector,
                                {
                                    backgroundColor: colors.SECONDORY_COLOR,
                                },
                            ]}
                        >
                            <Text style={[styles.applyText]}>Chat</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(!modalVisible)}
            >
                <View style={styles.centeredView} >
                    <View style={styles.modalView} >
                        <Text style={[styles.modalText, styles.modalTitleText]}>
                            This gig was previously cancelled. Do you want to apply again?
                        </Text>
                        <View style={styles.buttonView}>
                            <Pressable
                                onPress={() => {
                                    setModalVisible(false);
                                    validateUserSetup(
                                        apply(data),
                                        navigation,
                                        authData,
                                        dispatch
                                    );
                                }}
                                style={{ marginTop: "5%" }}
                            >
                                <LinearGradient
                                    {...colors.LINEAR_GRADIENT}
                                    style={styles.buttonCancel}
                                >
                                    <Text style={styles.textStyle}>
                                        Yes
                                    </Text>
                                </LinearGradient>
                            </Pressable>
                            <Pressable
                                onPress={() => {
                                    setModalVisible(false);
                                    
                                }}
                                style={{ marginTop: "5%" }}
                            >
                                <LinearGradient
                                    {...colors.LINEAR_GRADIENT}
                                    style={styles.buttonCancel}
                                >
                                    <Text style={styles.textStyle}>
                                        No
                                    </Text>
                                </LinearGradient>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </>
    );
}

const styles = {
    bottom_item_group: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        justifyContent: "space-between",
        marginTop: "4%",
    },
    applyText: {
        color: "#FFF",
        lineHeight: 28,
        fontSize: 14,
        fontFamily: "PoppinsBold",
    },
    baseSelector: {
        borderRadius: 12,
        height: 48,
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    duration: {
        color: "#000",
        fontFamily: "Poppins",
        fontSize: 15,
        lineHeight: 34,
        letterSpacing: 0.13,
    },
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
    buttonView: {
        flexDirection: "row",
        columnGap: 20,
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
    modalTitleText: {
        fontSize: 20,
        fontFamily: "PoppinsSemiBold",
    },
};
