import { useState } from 'react';
import { View, Text, TextInput, time, Pressable, Switch, StyleSheet,Image, Alert } from 'react-native';
import { ScrollView } from "react-native-gesture-handler";

export default function PostScreen({ navigation }) {
    
    return (
        <>


            <ScrollView>
            <View style={{}}>


                <View>
                    <Image style={{ alignSelf: "center", marginTop: 50 }} source={require('../../[removal.ai]_3954fca3-7da6-4a26-b0ac-061ede742ecb-ellipse11403.png')} />
                    {/* <Image style={{ position: "relative", alignSelf: "center", bottom: 20, right: -20 }} source={require('../../../assets/flat-color-icons_plus.png')} /> */}
                </View>
                <Text style={{fontSize:15,fontWeight:500,marginRight:"15%",marginLeft:"15%",marginTop:20}}>Closing your account means you will no longer have access to your gigs, and all of your information will be wiped from the system. If you would like to deactivate, sign below confirming</Text>
                <View style={{flexDirection:"row",marginLeft:"15%",marginTop: 50,marginRight:"35%"}}>
                <Image style={{ alignSelf: "center"}} source={require('../../Rectangle34626632.png')} />
                {/* <Text style={{fontSize:15,fontWeight:600,color:"#E9201E",marginTop:"2%",marginLeft:"5%"}}>I</Text> */}
                <Text style={{fontSize:15,fontWeight:600,marginLeft:"5%"}}>I confirm to close account permantly</Text>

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
                        marginTop: "15%",
                        marginBottom: 25,
                        marginLeft:"15%",
                        marginRight:"15%"
                    }}
                   

                >
                    <Text style={{color:"rgba(255, 255, 255, 1)", fontSize: 25,fontWeight:600 ,alignItems: "center" }} >Confirm</Text>
                </Pressable>


           

           </View>
           </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    option: { fontSize: 20 },
    switches: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: "55%"
    }
})
