import { useEffect } from "react";
import { Text, View, ScrollView, Pressable } from "react-native";
import Svg, {
    Path,
    G,
    Circle,
    Defs,
    LinearGradient,
    Stop,
    ClipPath,
} from "react-native-svg";
import { useDispatch, useSelector } from "react-redux";
import { subtractDateAndFormat } from "../../utils/date";
import {
    apply,
    chat,
    createChatThreadIfNessacaryThunk,
    validateUserSetup,
} from "../../utils/handleSetup";
import { updateGigsIfNecessary } from "../../redux/reducers/studentDataReducer";
import { fontSize, moderateScale } from "../../constants/responsive";
import useGlobalState from "../../../StateContext";
import { Entypo } from "@expo/vector-icons";

export default function ViewGigStudent({ route, navigation }) {
    const data = JSON.parse(route.params);

    const dispatch = useDispatch();
    const authData = useSelector(state => state.auth);
    const [, setChatFunction] = useGlobalState();

    useEffect(() => {
        dispatch(updateGigsIfNecessary);
    }, []);

    return (
        <ScrollView contentContainerStyle={{ flex: 1, marginHorizontal: "8%" }}>
            <Text
                style={{
                    width: moderateScale(289),
                    color: "#000",
                    fontFamily: "Poppins",
                    fontSize: fontSize(18),
                    fontStyle: "normal",
                    fontWeight: "700",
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
                    fontStyle: "normal",
                    fontWeight: 500,
                    lineHeight: 34,
                    letterSpacing: 0.13,
                    marginTop: "5%",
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
                        fontFamily: "Poppins",
                        fontSize: 15,
                        fontStyle: "normal",
                        fontWeight: 700,
                        lineHeight: 34,
                        letterSpacing: 0.16,
                        color: "rgba(237.5, 64.5, 49, 1)",
                    }}
                >
                    ${data.price}/hr
                </Text>

                <Text
                    style={{
                        color: "#000",
                        fontFamily: "Poppins",
                        fontSize: 15,
                        fontStyle: "normal",
                        fontWeight: 500,
                        lineHeight: 34,
                        letterSpacing: 0.13,
                    }}
                >
                    {" "}
                    |{" "}
                    {subtractDateAndFormat(
                        new Date(data.endDateTime),
                        new Date(data.dateTime)
                    )}
                </Text>
            </View>

            <View style={styles.bottom_item_group}>
                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 17 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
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
                        fontStyle: "normal",
                        fontWeight: 400,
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

            <View style={styles.bottom_item_group}>
                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 19 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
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
                        fontStyle: "normal",
                        fontWeight: "400",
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

            <Svg
                width={24}
                height={24}
                viewBox="0 0 19 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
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
                    fontStyle: "normal",
                    fontWeight: "400",
                    lineHeight: 34,
                    letterSpacing: 0.13,
                    marginLeft: "10%",
                    marginTop: "-8.5%",
                }}
            >
                {data.address}
            </Text>
            {data.isVirtual && (
                <Text
                    style={{
                        color: "#263238",
                        fontFamily: "Poppins",
                        fontSize: 15,
                        fontStyle: "normal",
                        fontWeight: "400",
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
                        fontStyle: "normal",
                        fontWeight: "400",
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
                    fontStyle: "normal",
                    fontWeight: 400,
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
                    width: 342,
                    height: 100,
                    borderRadius: 10,
                    alignSelf: "center",
                    marginTop: "14%",
                }}
            >
                <Pressable
                    onPress={() => {
                        const chatFinish = () =>
                            dispatch(
                                createChatThreadIfNessacaryThunk(
                                    data._id,
                                    data.title,
                                    data.client._id,
                                    {
                                        name:
                                            data.client.firstName +
                                            " " +
                                            data.client.lastName,
                                        profilePicture:
                                            data.client.profilePicture,
                                    }
                                )
                            );
                        validateUserSetup(
                            chat(
                                data._id,
                                data.client._id,
                                data.title,
                                data.client.firstName +
                                    " " +
                                    data.client.lastName,
                                false
                            ),
                            navigation,
                            authData,
                            dispatch,
                            chatFinish
                        );
                        setChatFunction(chatFinish);
                    }}
                >
                    <Svg
                        width={125}
                        height={125}
                        viewBox="0 0 67 67"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{
                            marginLeft: "30%",
                            marginTop: "-4%",
                            position: "relative",
                        }}
                    >
                        <G filter="url(#filter0_d_63_446)">
                            <Circle cx={31.5} cy={31.5} r={19.5} fill="#fff" />
                            <Circle
                                cx={31.5}
                                cy={31.5}
                                r={19}
                                stroke="#000"
                                strokeOpacity={0.26}
                            />
                        </G>
                    </Svg>

                    <Svg
                        width={50}
                        height={50}
                        viewBox="0 0 22 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ marginTop: "-40%", marginLeft: "45%" }}
                    >
                        <Path
                            d="M7.333 8.25h7.334m-7.334 3.667h5.5m3.667-8.25a2.75 2.75 0 012.75 2.75v7.333a2.75 2.75 0 01-2.75 2.75h-4.583l-4.584 2.75V16.5H5.5a2.75 2.75 0 01-2.75-2.75V6.417a2.75 2.75 0 012.75-2.75h11z"
                            stroke="#000"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </Svg>
                </Pressable>

                <Pressable
                    style={{ marginTop: "5%" }}
                    onPress={() =>
                        validateUserSetup(
                            apply(data._id),
                            navigation,
                            authData,
                            dispatch
                        )
                    }
                >
                    <Svg
                        width={66}
                        height={66}
                        viewBox="0 0 39 39"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{}}
                    >
                        <Circle
                            cx={19.5}
                            cy={19.5}
                            r={19.5}
                            fill="url(#paint0_linear_63_445)"
                        />
                        <LinearGradient
                            id="paint0_linear_63_445"
                            x1={9.45451e-8}
                            y1={9.62588}
                            x2={39.0103}
                            y2={10.4583}
                            gradientUnits="userSpaceOnUse"
                        >
                            <Stop stopColor="#F26647" />
                            <Stop offset={1} stopColor="#E91B1B" />
                        </LinearGradient>
                    </Svg>

                    <Svg
                        width={50}
                        height={50}
                        viewBox="0 0 19 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ marginLeft: "8%", marginTop: "-70%" }}
                    >
                        <G clipPath="url(#clip0_195_1168)">
                            <Path
                                d="M14.986 7.125a1.558 1.558 0 00-.747.002 1.83 1.83 0 00-.477-1 1.682 1.682 0 00-1.197-.5l-.063.002h-.008c-.262 0-.51.052-.738.147a1.424 1.424 0 00-.344-.551 1.726 1.726 0 00-1.324-.474h.006a2.968 2.968 0 10-4.164.577l.008 3.164a2.605 2.605 0 00-1.701.69c-.675.735-.675 1.875-.675 3.3v.855a4.295 4.295 0 001.665 3.282l.425.423c1.473 1.508 2.827 1.96 5.962 1.96 3.42 0 5.011-1.913 5.011-6.01v-2.98c0-.915-.261-2.519-1.639-2.887zm.451 2.79v3.076c0 4.002-1.531 4.822-3.823 4.822-3.088 0-4.038-.464-5.107-1.58l-.427-.44a3.15 3.15 0 01-1.33-2.451v-.873a3.974 3.974 0 01.354-2.482c.22-.157.512-.27.829-.285l.003.831v-.261l-.403 1.781a.221.221 0 00.403.18l1.188-1.439a.254.254 0 000-.108v-6.66l-.001-.047c0-.304.098-.584.264-.812a.606.606 0 01.474-.186c.25 0 .45.202.45.45V8.04a.594.594 0 001.188 0V6.472a.558.558 0 01.596-.535.499.499 0 01.592.49v1.612a.594.594 0 001.187 0v-.76a.534.534 0 01.596-.45.512.512 0 01.401.13c.12.154.19.35.19.563v.992a.594.594 0 00.599.587.606.606 0 00.589-.463.61.61 0 01.19-.324.32.32 0 01.265 0 1.64 1.64 0 01.733 1.574l.002-.008-.002.036z"
                                fill="#fff"
                            />
                        </G>
                        <Defs>
                            <ClipPath id="clip0_195_1168">
                                <Path fill="#fff" d="M0 0H19V20H0z" />
                            </ClipPath>
                        </Defs>
                    </Svg>
                </Pressable>
            </View>
        </ScrollView>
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
};
