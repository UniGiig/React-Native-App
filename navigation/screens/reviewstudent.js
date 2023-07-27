import { Text, View, FlatList, TouchableOpacity, Pressable, Image } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

import { AntDesign } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';


export default function ReviewStudent({ navigation }) {


    return (
        <ScrollView>
            <View style={{ marginLeft: 20, marginRight: 20 }}>

                <View style={{ justifyContent: "center" }}>
                    <Image style={{ alignSelf: "center", width: 93, height: 93, marginTop: 100 }} source={require('../../teenyicons_tick-circle-solid.png')} />
                    <Image style={{ position: "relative", alignSelf: "center", bottom: 150, right: -10 }} source={require('../../groupdots.png')} />

                </View>


                <Text style={{ textAlign: "center", color: 'rgba(0, 0, 0, 0.75)', fontSize: 21, fontWeight: '600', lineHeight: 31, wordWrap: 'break-word', marginTop: -80, marginBottom: 20 }}>Review and Apply</Text>
                <View style={{ marginLeft: 25, marginRight: 20, width: 324, height: 204, borderRadius: 10, justifyContent: "center", backgroundColor: "rgb(235,235,235)", borderShadow: 10 }}>

                    <View style={{ flexDirection: "row", marginTop: -10 }}>


                        <Text style={{ fontSize: 15, marginLeft: 10, fontWeight: 600, lineHeight: 24, paddingTop: 20, marginRight: 30 }}>Help me to arrange party for my friend's birthday</Text>
                        <Image style={{ width: 58, height: 58, marginTop: 10, marginLeft: -20, alignContent: "center" }} source={require('../../Ellipse11126.png')} />


                    </View >
                    <Text style={{ fontSize: 16, fontWeight: 700,marginLeft:50 }}>aaeeaaaaaaaaaa.</Text>
                    <View style={{ flexDirection: "row", marginRight: 20, fontSize: 16, marginTop: 20,justifyContent:"space-between", marginLeft: 10 }}>
                        <Text style={{ color: 'red', fontSize: 16, fontWeight: 700 }}>$45/hr</Text>
                        <Text style={{ fontSize: 16, fontWeight: 400 }}>03 Hours</Text>
                        {/* <Text style={{ fontSize: 16, fontWeight: 700 }}>aaeeaaaaaaaaaa.</Text> */}


                    </View>


                    <View style={{ flexDirection: "row",justifyContent:"space-between", marginLeft: 10, fontSize: 16, marginTop: 20, fontSize: 13, fontWeight: 400, lineHeight: 34 }}>
                        <Text><AntDesign name="calendar" size={14} color="black" /> Thursday June 18,2023 </Text>
                       






                    </View>
                    <View style={{justifyContent:"space-between",marginLeft: 10, fontSize: 16, fontSize: 13, fontWeight: 400, marginBottom:10,lineHeight: 34 }}>
                    <Text style={{marginTop:10}}><AntDesign name="clockcircleo" size={14} color="black" /> 9:00 AM PDT </Text>
                    </View>
                    <Text style={{ marginLeft: 10 }}><Entypo name="location-pin" size={14} color="black" />124 Street USA</Text>





                </View>
                <Pressable
                    style={{

                        paddingTop: 15,
                        width: 319,
                        height: 58,
                        backgroundColor: '#F26647',
                        //alignContent:"center",
                        alignSelf: 'center',
                        alignItems: 'center',
                        borderRadius: 11,
                        marginTop: 50,
                        marginBottom: 25,



                    }}

                // onPress={handleNext}


                >

                    <Text onPress={() => { navigation.navigate("StudentHomeScreen") }} style={{ fontSize: 25, alignItems: "center" }} >Submit</Text>
                </Pressable>






            </View>
        </ScrollView>


    );
}
