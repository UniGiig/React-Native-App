import { Image, Text, StyleSheet, Pressable, View} from "react-native"
import TouchableOpacity from "./TouchableOpacity"
import { moderateScale, verticalScale } from "../constants/responsive"

export default function Job({ data, navigation, userId }) {
    console.log(data)
    console.log(data.client_id)
    return (
        <Pressable style={{ width: "70%", borderRadius: 10, backgroundColor: "#FFF", flexDirection: "row", marginVertical: 5, padding: 3 }} onPress={() => {
                navigation.navigate("Chat", {
                    gigId: data._id,
                    userId,
                    cleint_id:data.cleint_id,
               
                   
                    name:data.name,


              
                        profilePicture:data[data.client_id].profilePicture,
                        name:data.name,
                        
                        title:data.title

                })
            }}>
            <View style={{alignSelf: "flex-start", marginTop: "2%", marginLeft: "2%",}}>
                <Image source={{uri:data[data.client_id].profilePicture}} style={{ width: moderateScale(56.624), height: moderateScale(56.624),borderRadius:moderateScale(56.624)/2}}/>
            </View>

            <View style={{alignContent: "flex-start", alignItems: "flex-start", marginLeft: "4%"}}>
                <Pressable onPress={() => navigation.navigate("View Job")} style={{alignSelf: "flex-start"}}>
                    <Text style={{ color: "#000", fontFamily: "Poppins", fontSize: 14, fontStyle: "normal", fontWeight: 700, marginBottom: "5%"}}>{data.name}</Text>
                </Pressable>

                <Text style={{ color: "#ADAFBB", textAlign: "right", fontFamily: "Sk-Modernist", fontSize: 12, fontStyle: "normal", fontWeight: 700, marginTop: "-6%", marginLeft: "70%" }}>{data.duration}</Text>

                <Text style={{ color: "rgba(0,0,0,0.81)", fontFamily: "Poppins", fontSize: 12, fontStyle: "bold", fontWeight: "700", marginTop: "1.75%",marginBottom:verticalScale(10) }}>{data.title}</Text>

                <Text style={{ color: "#000", fontFamily: "Poppins", fontSize: 11, fontStyle: "normal", fontWeight: 400, lineHeight: 16.5}}>{data.des}</Text>

                <TouchableOpacity
                    style={{
                        alignSelf: "flex-end",
                        marginBottom: "7%",
                        marginRight: "1%",
                        width: 63,
                        height: 28,
                        backgroundColor: "#474747",
                        borderRadius: 6,
                        overflow: "hidden",
                    }}
                    onPress={() => navigation.navigate("Apply Screen", data._id)}
                >
                    <Text style={styles.applyText}>Apply</Text>
                </TouchableOpacity>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    applyText: {
        color: "#FFF",
        fontFamily: "Poppins",
        fontSize: 12,
        fontStyle: "normal",
        fontWeight: 700,
        lineHeight: 34,
        letterSpacing: 0.12,
        marginLeft: "25%",
        marginTop: "-5%" 
    }
})