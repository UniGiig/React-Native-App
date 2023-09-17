import { StyleSheet } from 'react-native';
import { fontSize, moderateScale, verticalScale } from '../../../../constants/responsive';
import { colors } from '../../../../constants/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
headerContainer:{backgroundColor: '#fff',
paddingHorizontal:moderateScale(20),

shadowColor: '#000',
shadowOffset: { width: 1, height: 1 },
shadowOpacity:  0.4,
shadowRadius: 3,
elevation: 5,width:undefined,alignSelf:"stretch",height:verticalScale(50),justifyContent:"space-between",flexDirection:"row",alignItems:"center"},
backButtonContainer:{height:verticalScale(30),width:verticalScale(30),borderRadius:verticalScale(30p)/2,alignItems:"center",justifyContent:"center",borderColor:colors.BLACK,borderWidth:1},
backButtomImageStyle:{height:verticalScale(20),width:moderateScale(20),},
textStyle:{fontSize:fontSize(16),color:colors.BLACK,fontWeight:"500"},
backButtonContainer2:{height:verticalScale(34),width:verticalScale(34),borderRadius:verticalScale(34)/2,},
});

export default styles;