import { StyleSheet } from "react-native"
import { fontSize, moderateScale, verticalScale } from "../constants/responsive"

export const SharedStyles = StyleSheet.create({
    signin_content: {
        width: "60%",
        // minWidth: "40%",
        // maxWidth: "60%",
        marginLeft: "auto",
        marginRight: "auto",
        paddingTop: 15,
        textAlign: "center"
    },
    signin_header: {
        fontWeight: '600',
        fontSize: fontSize(25),
        paddingBottom: verticalScale(20),
        margin: "auto",
        textAlign: "center"
    },
    error_txt: {
        
    },
    username_text: {
        backgroundColor: "white",
        padding: moderateScale(10),
        margin: moderateScale(10),
        borderRadius: 8,
        borderWidth: 1
    },
    flexbox: {
        flexDirection: 'row',
        flexWrap: 'wrap'
    },
    h1: {
        fontSize: fontSize(35),
        fontWeight: '600',
        textAlign: 'center'
    },
    h2: {
        fontSize: 25,
        fontWeight: '500',
        textAlign: 'center'
    },
    linearGradientButton: {
        width: "100%",
        alignSelf: 'center',
        alignItems: 'center',
        paddingVertical: 10, // Had to use 20/'6%' on another screen. Is 6% appropiate for all?
    }
})

export const buttonStyles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 4,
        elevation: 3,
        backgroundColor: 'black',
        marginVertical: 8,
        width: "55%",
        marginLeft: "25%"
      },
      text: {
        fontSize: 16,
        lineHeight: 21,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: 'white',
      },
})