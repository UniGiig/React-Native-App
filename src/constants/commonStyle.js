import { StyleSheet } from "react-native";

import colors from "./colors";
import {
    fontSize,
    moderateScale,
    scale,
    verticalScale,
} from "./responsive"

const commonStyles = StyleSheet.create({
    cardShadow: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,

        elevation: 2,
    },
    parentStyle: {
        flex: 1,
    },
    childContainer: {
        flex: 1,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",

    },
    parentSafeAreaStyle: {
        flex: 0,
    },
    parentBottomSafeAreaStyle: {
        flex: 1,
    },
    statusBarStyle: {
        flex: 1,
    },
    bottomTabContainer: {
        flexDirection: "row",
        width: "100%",
        zIndex: 300,
    },
    buttonStyle: {
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center",
    },
    textStyle: {
        textTransform: "capitalize",

        fontSize: fontSize(12),
        marginBottom: verticalScale(10),
    },
    imageContainer: {
        justifyContent: "center",
        alignItems: "center",
        marginTop: verticalScale(7),
    },
    imageStyle: {
        height: verticalScale(15),
        width: verticalScale(15),
    },
    noDataView: {
        flex: 1,
        alignItems: "center",
        paddingTop: verticalScale(80),
    },
    noDataText: {
        fontSize: scale(16),
        fontWeight: "normal",

        lineHeight: verticalScale(22),
        marginTop: verticalScale(6),
    },
    commonShadow: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 2,
    },
    commonShadow2: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 2,
    },
    dotStyle: {
        height: moderateScale(6),
        width: moderateScale(6),
        borderRadius: moderateScale(6) / 2,
    },
    iconStyle: {
        height: verticalScale(20),
        width: moderateScale(20),
        marginBottom: verticalScale(5),
    },
    flexStyle: { flex: 1 },
});

export default commonStyles;
