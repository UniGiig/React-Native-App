import { StyleSheet } from "react-native";
import {
    fontSize,
    moderateScale,
    verticalScale,
} from "../../../../constants/responsive";
import { colors } from "../../../../constants/colors";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
    },
    headerContainer: {
        backgroundColor: "#fff",
        paddingHorizontal: moderateScale(20),

        shadowColor: "#000",
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.4,
        shadowRadius: 3,
        elevation: 5,
        width: undefined,
        alignSelf: "stretch",
        height: verticalScale(50),
        justifyContent: "space-between",
        flexDirection: "row",
        alignItems: "center",
    },
    backButtonContainer: {
        height: verticalScale(30),
        width: verticalScale(30),
        borderRadius: verticalScale(30) / 2,
        alignItems: "center",
        justifyContent: "center",
        borderColor: colors.BLACK,
        borderWidth: 1,
    },
    backButtomImageStyle: {
        height: verticalScale(20),
        width: moderateScale(20),
    },
    textStyle: {
        fontSize: fontSize(16),
        color: colors.BLACK,
        fontWeight: "500",
    },
    backButtonContainer2: {
        height: verticalScale(34),
        width: verticalScale(34),
        borderRadius: verticalScale(34) / 2,
    },
    cellContainer: {
        backgroundColor: "white",
        borderRadius: 8,
        flexDirection: "row",

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
        padding: verticalScale(10),
        marginHorizontal: moderateScale(20),
        marginTop: verticalScale(15),
        width: undefined,
        alignSelf: "stretch",
        backgroundColor: "white",
    },
    userImageStyle: {
        backgroundColor: "gray",
        height: moderateScale(50),
        width: moderateScale(50),
        borderRadius: moderateScale(50) / 2,
    },
    otherContainer: { flex: 1 },
    messageTextStyle: {
        fontWeight: "400",
        fontFamily: "Poppins",
        lineHeight: fontSize(15),
        flexShrink: 1,
        paddingHorizontal: moderateScale(20),
        fontSize: fontSize(12),
    },
    timeTextStyle: {
        marginTop: verticalScale(6),
        fontWeight: "300",
        fontFamily: "Poppins",
        lineHeight: fontSize(12),
        flexShrink: 1,
        paddingHorizontal: moderateScale(20),
        fontSize: fontSize(10),
    },
});

export default styles;
