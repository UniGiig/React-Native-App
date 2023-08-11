import { Text, View, Platform, Pressable, TouchableOpacity, Image } from "react-native";
import Svg, { Path, G, Circle, Defs, LinearGradient, Stop } from "react-native-svg"
import apis from "../api_services/apis";
import { endpoints } from "../api_services/endpoints";
import { updateStatus } from "../redux/reducers/authReducer";
import { useDispatch } from "react-redux";
import { fontSize, moderateScale, verticalScale } from "../constants/responsive";
import { colors } from "../constants/colors";


function validateUserSetup(nav, navigation, userData, dispatch) {
    if (userData.status !== "active") {
        apis.getApiCall(endpoints.userSetup, "", userData.token, data => {
            // I just love data!
            if (data.data.data === true) {
                dispatch(updateStatus("active"))
                return navigation.navigate(nav.route, nav.data);
            } else {
                dispatch(updateStatus("inactive"))
                navigation.navigate("Set Up 1", nav)
            }
        }, () => { })
    } else {
        navigation.navigate(nav.route, nav.data)
    }
}

export default function Job({ data, userData, navigation }) {
    const dispatch = useDispatch()

    const handleChat = () => {
        validateUserSetup({
            route: "Inbox Stack",
            data: {
                screen: "Chat",
                params: {
                    gigId: data._id,
                    userId: userData._id
                },
                initial: false,
            }
        }, navigation, userData, dispatch)
    }

    return (
        <TouchableOpacity onPress={(e) => { navigation.navigate("ViewGigStudent") }} style={{ ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5 }, android: { elevation: 5 } }), width: '90%', borderRadius: 10, backgroundColor: "#FFF", justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginTop: moderateScale(20), padding: moderateScale(15) }}>
            <View style={{ width: "100%",  flexDirection: "row", justifyContent: "space-between" }}>
                <Text numberOfLines={2} style={{ fontWeight: 'bold', flexShrink: 1, fontSize: fontSize(16), color: colors.BLACK, marginRight: moderateScale(10) }}>{data.title}</Text>
                <View style={{ flexDirection: "row" }}>
                    <View style={{ backgroundColor: colors.WHITE,justifyContent:"center", alignItems: "center", borderRadius: verticalScale(30) / 2, height: verticalScale(30), width: verticalScale(30), borderColor: 'gray', borderWidth: 1 }}>
                        <Image source={require("../../assets/tabler_message.png")} style={{ width: moderateScale(20), height: moderateScale(20),  }}></Image>
                    </View>
                    <View style={{ marginLeft:moderateScale(10),backgroundColor: "red",justifyContent:"center", alignItems: "center", borderRadius: verticalScale(30) / 2, height: verticalScale(30), width: verticalScale(30), borderColor: 'red', borderWidth: 1 }}>
                        <Image source={require("../../assets/vaadin_touch.png")} style={{ width: moderateScale(20), height: moderateScale(20),  }}></Image>
                    </View>
                </View>

            </View>
            <View style={{ width: "100%",  flexDirection: "row" ,marginTop:verticalScale(10)}}>
            <Text
                style={{
                    fontFamily: "Poppins",
                    fontSize: fontSize(16),
                    fontWeight: 'bold',
                    color: "rgba(237.5, 64.5, 49, 1)"
                }}
            >${data.price}/hr</Text>

            <Text
                style={{
                    color: "#263238",
                    fontFamily: "Poppins",
                    fontSize: fontSize(15),
                    fontStyle: "normal",
                    fontWeight: 'bold',
                
                 
                }}
            >   |    {data.duration}</Text>
            </View>
<View style={{flexDirection:"row",justifyContent:"space-between",width:'100%',marginTop:verticalScale(10)}}>
    <View style={{flexDirection:'row'}}>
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
            <Text
                style={{
                    color: "#263238",
                    fontFamily: "Poppins",
                    fontSize: 13,
                  
                   
                }}
            >{data.date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</Text>
</View>
<View style={{flexDirection:"row",justifyContent:"center"}}>
            <Svg
                width={19}
                height={19}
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
                    fontSize: 13,
       
            
                }}
            >11:00 AM PDT</Text>
            </View>
</View>
<View style={{flexDirection:"row",width:'100%',marginTop:verticalScale(10)}}>
            <Svg
                width={19}
                height={19}
                viewBox="0 0 19 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
               
            >
                <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                    fill="#000"
                />
            </Svg>
            <Text style={{ color: "#263238", fontFamily: "Poppins", fontSize: fontSize(13), fontStyle: "normal", fontWeight: 400}}>{data.address}</Text>
            </View>
            <Text style={{ marginTop:verticalScale(15),color: "#263238", fontFamily: "Poppins", fontSize: 10, fontStyle: "normal", fontWeight: 400, lineHeight: 34, letterSpacing: 0.1, marginLeft: "62%", marginTop: "-4%" }}>{" Posted 19 mins ago"}</Text>
        </TouchableOpacity>
    )
}