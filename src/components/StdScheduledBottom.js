import { useDispatch, useSelector } from "react-redux";
import useGlobalState from "../../StateContext";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
    chat,
    createChatThreadIfNessacaryThunk,
    validateUserSetup,
} from "../utils/handleSetup";
import { ClipPath, Defs, G, Path, Svg } from "react-native-svg";
export default GigsScheduledBottomBar = ({ data, navigation }) => {
    const dispatch = useDispatch();
    const authData = useSelector(state => state.auth);
    const [_, setChatFunction] = useGlobalState();

    return (
        <View style={styles.container}>
            <Pressable
                onPress={e => {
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
                                    profilePicture: data.client.profilePicture,
                                    pushNotificationKey:
                                        data?.client?.pushNotificationKey,
                                }
                            )
                        );
                    validateUserSetup(
                        chat(
                            data._id,
                            data,
                            data.client?._id,
                            data.title,
                            data.client?.firstName,
                            false,
                            data?.client?.pushNotificationKey
                        ),
                        navigation,
                        authData,
                        dispatch,
                        chatFinish
                    );
                    setChatFunction(chatFinish);
                }}
            >
                <View style={styles.bottom_item_group}>
                    <Svg width={28} height={28} viewBox="0 0 34 34" fill="none">
                        <G
                            clipPath="url(#clip0_194_1040)"
                            fill="#fff"
                            // translateX={4.4}
                            translateY={4.2}
                        >
                            <Path d="M 5.487 19.22 l 3.039 -1.014 l 0.532 0.266 c 1.222 0.61 2.58 0.934 4.005 0.934 c 4.758 0 8.624 -3.746 8.624 -7.906 s -3.866 -7.906 -8.625 -7.906 c -4.758 0 -8.624 3.746 -8.624 7.906 c 0 1.553 0.56 3.128 2.087 5.122 l -1.04 2.596 M 4.47 21.073 a 0.719 0.719 0 0 1 -0.896 -0.949 l 1.311 -3.277 C 3.69 15.28 3 13.405 3 11.5 c 0 -4.764 4.313 -9.344 10.063 -9.344 c 5.75 0 10.062 4.58 10.062 9.344 c 0 4.764 -4.313 9.344 -10.063 9.344 a 10.356 10.356 0 0 1 -4.647 -1.087 l -3.944 1.315" />
                            <Path d="M12.463 12.65a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm4.312 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm-8.625 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3z" />
                        </G>
                    </Svg>

                    <Text style={styles.chat}>Chat</Text>
                </View>
            </Pressable>

            <Pressable
                style={styles.bottom_item_group}
                onPress={() => {
                    navigation.navigate("Cancel", {
                        _id: data?.students?.applicationId,
                    });
                }}
            >
                <Svg width={16} height={16} viewBox="0 0 20 20" fill="none">
                    <G clipPath="url(#clip0_87_627)">
                        <Path
                            d="M10 0a10 10 0 100 20 10 10 0 000-20zM2 10a8 8 0 011.69-4.9L14.9 16.31A8 8 0 012 10zm14.31 4.9L5.1 3.69A8 8 0 0116.31 14.9z"
                            fill="#fff"
                        />
                    </G>
                    <Defs>
                        <ClipPath id="clip0_87_627">
                            <Path fill="#fff" d="M0 0H20V20H0z" />
                        </ClipPath>
                    </Defs>
                </Svg>

                <Text style={styles.cancel}>Cancel</Text>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
        paddingVertical: 10,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        backgroundColor: "rgba(0,0,0,0.79)",
        marginTop: "2%",
        paddingHorizontal: 15,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    bottom_item_group: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    chat: {
        color: "#FFF",
        fontFamily: "Poppins",
        fontSize: 16,
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: 34,
        letterSpacing: 0.15,
    },
    cancel: {
        color: "#FFF",
        fontFamily: "Poppins",
        fontSize: 16,
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: 34,
        letterSpacing: 0.15,
        paddingLeft: 8,
    },
});
