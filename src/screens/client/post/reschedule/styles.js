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
  
    input: {
        marginTop:verticalScale(10),
        borderWidth: 1,
        borderColor: 'D3D3D3',
        borderRadius: 5,
        padding: 10,
        fontSize: fontSize(15),
     
        width:undefined,alignSelf:"stretch",
       height:verticalScale(180), // Set the minimum height to control the number of lines
      },
    
    
      container2: {
        flex: 1,
        padding: verticalScale(30),
        
      },
      text1: {
        lineHeight: verticalScale(25),
        color: 'gray',
        fontSize: fontSize(20),
        width: moderateScale(200),
        textAlign: 'center',
      },
      row: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        alignSelf: 'stretch',
        marginTop: verticalScale(30),
      },
      icon: {
        height: verticalScale(20),
        width: moderateScale(20),
      },
      text2: {
        lineHeight: verticalScale(25),
        fontWeight: 'bold',
        color: 'black',
        fontSize: fontSize(15),
        width: moderateScale(200),
        textAlign: 'center',
      },
 
      cancelButton: {
        height: verticalScale(40),
        width: '100%',
        backgroundColor: 'red',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: verticalScale(20),
        borderRadius: moderateScale(10),
      },
      cancelButtonText: {
        lineHeight: verticalScale(25),
        fontWeight: 'bold',
        color: 'white',
        fontSize: fontSize(15),
        width: moderateScale(200),
        textAlign: 'center',
      },
      noCancelButton: {
        borderWidth: 1,
        borderColor: 'gray',
        height: verticalScale(40),
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: verticalScale(12),
        borderRadius: moderateScale(10),
      },
      noCancelButtonText: {
        lineHeight: verticalScale(25),
        fontWeight: 'bold',
        color: 'gray',
        fontSize: fontSize(15),
        width: moderateScale(200),
        textAlign: 'center',
      },
    
    
    
    
    
});

export default styles;
