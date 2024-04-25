import { useDispatch, useSelector } from "react-redux";
import useGlobalState from "../../StateContext";
import { Pressable, StyleSheet, Text } from "react-native";
import {
    chat,
    createChatThreadIfNessacaryThunk,
    validateUserSetup,
} from "../utils/handleSetup";
import { G, Path, Svg } from "react-native-svg";

export default GigsAppliedBottomBar = ({ data, navigation }) => {
    const user_id_info = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const [, setChatFunction] = useGlobalState();

    return (
        <Pressable
            style={styles.container}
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
                                profilePicture: data.client.profilePicture,
                            }
                        )
                    );
                validateUserSetup(
                    chat(
                        data._id,
                        data,
                        data.client._id,
                        data.title,
                        data.client.firstName + " " + data.client.lastName,
                        false,
                        data?.client?.pushNotificationKey
                    ),
                    navigation,
                    user_id_info,
                    dispatch,
                    chatFinish
                );
                setChatFunction(chatFinish);
            }}
        >
            <Svg width={20} height={20} viewBox="0 0 23 23" fill="none">
                <G fill="#fff">
                    <Path d="M5.487 19.22l3.039-1.014.532.266c1.222.61 2.58.934 4.005.934 4.758 0 8.624-3.746 8.624-7.906s-3.866-7.906-8.625-7.906c-4.758 0-8.624 3.746-8.624 7.906 0 1.553.56 3.128 1.59 4.475l.497.647-1.04 2.596.002.001zM4.47 21.073a.719.719 0 01-.896-.949l1.311-3.277C3.69 15.28 3 13.405 3 11.5c0-4.764 4.313-9.344 10.063-9.344 5.75 0 10.062 4.58 10.062 9.344 0 4.764-4.313 9.344-10.063 9.344a10.356 10.356 0 01-4.647-1.087l-3.944 1.315v.002z" />
                    <Path d="M12.463 12.65a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm4.312 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3zm-8.625 0a1.15 1.15 0 110-2.3 1.15 1.15 0 010 2.3z" />
                </G>
            </Svg>

            <Text style={styles.chat}>Chat</Text>
        </Pressable>
    );
};
const styles = StyleSheet.create({
    container: {
        width: "100%",
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        backgroundColor: "rgba(0,0,0,0.79)",
        marginTop: "3%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        alignContent: "center",
        paddingVertical: "2%",
    },
    chat: {
        color: "#FFF",
        fontFamily: "Poppins",
        fontSize: 15,
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: 34,
        letterSpacing: 0.15,
        paddingLeft: "2%",
    },
});
