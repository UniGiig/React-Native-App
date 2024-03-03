import { StyleSheet } from "react-native";
import {
    fontSize,
    moderateScale,
    verticalScale,
} from "../../../../constants/responsive";
import { colors } from "../../../../constants/colors";

const styles = StyleSheet.create({
    dateContainerStyle: {
        justifyContent: "center",
        flexDirection: "row",
        width: "100%",
        paddingVertical: verticalScale(10),
    },
    dayCalenderLabelsWrapper: {
        borderBottomWidth: 0,
        backgroundColor: "transparent",
        borderTopWidth: 0,
    },
    calenderTextStyle: {
        fontFamily: "Poppins",
        color: "#000000",
    },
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
        fontFamily: "PoppinsBold",
    },
    backButtonContainer2: {
        height: verticalScale(34),
        width: verticalScale(34),
        borderRadius: verticalScale(34) / 2,
    },

    input: {
        marginTop: verticalScale(10),
        borderWidth: 1,
        borderColor: "#D3D3D3",
        borderRadius: 5,
        padding: 10,
        fontFamily: 'Poppins',
        fontSize: fontSize(15),
        marginHorizontal: verticalScale(20),
        width: undefined,
        alignSelf: "stretch",
        height: verticalScale(120), // Set the minimum height to control the number of lines
    },

    container2: {
        flex: 1,
        paddingTop: verticalScale(10),
    },
    topText: {
        color: "black",
        fontFamily: "Poppins",
        fontSize: fontSize(15),
        marginBottom: moderateScale(10),
        textAlign: "center",
        fontWeight: "200",
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
        alignSelf: "stretch",
        marginTop: verticalScale(20),

        paddingHorizontal: verticalScale(20),
    },
    icon: {
        height: verticalScale(20),
        width: moderateScale(20),
    },
    reasonText: {
        color: "black",
        fontSize: fontSize(15),
        fontFamily: "PoppinsBold",
        width: moderateScale(200),
        marginLeft: moderateScale(10),
    },
    rescheduleButton: {
        height: verticalScale(40),
        width: undefined,
        alignSelf: "stretch",
        backgroundColor: "red",
        alignItems: "center",
        justifyContent: "center",
        marginTop: verticalScale(20),
        borderRadius: moderateScale(10),
        marginHorizontal: moderateScale(20),
    },
    startDateButtonStyle: {
        flexDirection: "row",
        height: verticalScale(40),
        width: moderateScale(140),
        alignSelf: "stretch",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: moderateScale(14),
        marginHorizontal: moderateScale(20),
        borderRadius: moderateScale(10),
        borderWidth: 1,
        borderColor: "#857389",
    },
    rescheduleButtonText: {
        lineHeight: verticalScale(25),
        color: "white",
        fontSize: fontSize(15),
        width: moderateScale(200),
        textAlign: "center",
        fontFamily: "PoppinsBold",
    },
    startDateButtonText: {
        lineHeight: verticalScale(25),
        color: "#000000",
        fontSize: fontSize(15),
        fontFamily: "PoppinsBold",
        textAlign: "center",
    },
});

export default styles;
