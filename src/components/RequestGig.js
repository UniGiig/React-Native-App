import { useNavigation } from "expo-router";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { G, Path, Svg } from "react-native-svg";
import AddressView from "./AddressView";
import {
    subtractDateAndFormat,
    subtractDateAndFormatNoNegative,
} from "../utils/date";
import { Entypo } from "@expo/vector-icons";
import { capitalizeFirstLetter } from "../utils/handleSetup";
import { colors } from "../constants/colors";
import { updateRequestGigs } from "../redux/reducers/clientDataReducer";
import { useDispatch } from "react-redux";

export default GigsPast = ({ item, navigation }) => {
    const showAddress = item?.isShowLocation && item?.address?.length > 0;
    const dispatch = useDispatch();
    return (
        <View style={styles.container}>
            <Pressable
                onPress={() =>
                    navigation.navigate("ViewGigClient", {
                        gigId: item._id,
                        gigData: JSON.parse(JSON.stringify(item)),
                    })
                }
                style={styles.headerContainer}
            >
                <Text style={styles.title}>{item.title}</Text>

                {showAddress ? <AddressView address={item.address} /> : null}

                <View style={styles.iconLabelGroup}>
                    <Svg
                        width={17}
                        height={17}
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <Path
                            d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                            fill="#000"
                        />
                    </Svg>
                    <Text style={styles.expiry}>
                        {subtractDateAndFormatNoNegative(
                            item.expiry,
                            new Date()
                        )
                            ? "Expires in " +
                              subtractDateAndFormatNoNegative(
                                  item.expiry,
                                  new Date()
                              )
                            : "Expired"}
                    </Text>
                </View>

                {item?.recurringType ? (
                    <View style={styles.iconLabelGroup}>
                        <Entypo name="cycle" size={17} color="black" />
                        <Text style={styles.recurringType}>
                            {capitalizeFirstLetter(item?.recurringType)}
                        </Text>
                    </View>
                ) : undefined}
                <Text style={styles.posted}>
                    Posted{" "}
                    {subtractDateAndFormat(
                        new Date(),
                        new Date(item.createdAt)
                    )}{" "}
                    ago
                </Text>
            </Pressable>
            <Pressable
                onPress={() => {
                    dispatch(updateRequestGigs);
                    navigation.navigate("Applicants Screen", {
                        gigId: item._id,
                        gigTitle: item.title,
                    });
                }}
                style={styles.footer}
            >
                <Svg
                    width={31}
                    height={31}
                    viewBox="0 0 31 31"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <G clipPath="url(#clip0_390_1942)" fill="#fff">
                        <Path d="M10.333 13.898h-.749a7.467 7.467 0 00-5.537 2.17l-.206.241v7.13h3.513v-4.047l.474-.534.215-.25a9.471 9.471 0 014.056-2.462 5.674 5.674 0 01-1.766-2.248zM26.987 16.043a7.467 7.467 0 00-5.537-2.17c-.313 0-.627.018-.938.051a5.675 5.675 0 01-1.722 2.11 9.395 9.395 0 014.305 2.583l.215.241.465.534v4.056h3.393v-7.164l-.18-.241zM9.558 12.22h.267a5.554 5.554 0 012.678-5.417 3.522 3.522 0 10-2.945 5.45v-.034zM21.037 11.573c.01.198.01.397 0 .595.165.026.332.04.5.043h.163a3.521 3.521 0 10-3.212-5.322 5.623 5.623 0 012.549 4.684zM15.388 15.431a3.85 3.85 0 100-7.698 3.85 3.85 0 000 7.698z" />
                        <Path d="M15.595 17.48a8.345 8.345 0 00-6.123 2.325l-.215.242v5.45a1.352 1.352 0 001.378 1.327h9.894a1.353 1.353 0 001.378-1.327v-5.433l-.207-.259a8.249 8.249 0 00-6.105-2.325z" />
                    </G>
                </Svg>
                <Text style={styles.viewApp}>
                    View Applicants ({item.appliedUsers})
                </Text>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.15,
                shadowRadius: 5,
            },
            android: { elevation: 5 },
        }),
        width: "85%",
        borderRadius: 10,
        backgroundColor: colors.BACKGROUND,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        marginTop: 10,
    },
    headerContainer: {
        width: "100%",
        padding: 10,
    },
    title: {
        width: "100%",
        color: "#000",
        fontFamily: "Poppins",
        fontSize: 15,
        fontStyle: "normal",
        fontWeight: 700,
        lineHeight: 24,
        letterSpacing: -0.09,
        marginBottom: 6,
    },
    iconLabelGroup: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
    },
    expiry: {
        color: "#263238",
        fontFamily: "Poppins",
        fontSize: 13,
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: 34,
        letterSpacing: 0.13,
        paddingLeft: "5%",
    },
    recurringType: {
        color: "#263238",
        fontFamily: "Poppins",
        fontSize: 13,
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: 34,
        letterSpacing: 0.13,
        paddingLeft: "5%",
    },
    posted: {
        color: "#263238",
        fontFamily: "Poppins",
        fontSize: 11,
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: 34,
        letterSpacing: 0.11,
        alignSelf: "flex-end",
        paddingRight: "2%",
    },
    footer: {
        width: "100%",
        paddingVertical: "2%",
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        backgroundColor: "rgba(237.5,64.5,49,1)",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    viewApp: {
        color: "#FFF",
        fontFamily: "Poppins",
        fontSize: 15,
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: 34,
        letterSpacing: 0.15,
    },
});
