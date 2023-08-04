import { useState } from 'react';
import { View, Text, TextInput, time, Pressable, Switch, StyleSheet,Image, Alert } from 'react-native';
import { ScrollView } from "react-native-gesture-handler";

export default function PostScreen({ navigation }) {
    
    return (
        <>


            <ScrollView>
            <View style={{marginLeft:"15%",marginRight:"15%",marginTop:"10%"}}>

                <Text style={{fontSize:17,color:"#263238",fontWeight:400,lineHeight:34,letterSpacing:0.17,}}>Are you sure to send a cancel request</Text>

                <View style={{flexDirection:"row",marginLeft:"-10%",marginRight:"40%",marginTop:"10%",justifyContent:"space-between"}}>
                <Image source={require("../../tabler_message.png")} style={{width: 22, height: 22,  alignSelf: "center"}}></Image>
                <Text style={{fontSize:15,fontWeight:400,lineHeight:19.50}}>Reason for cancellation</Text>

                </View>
                <TextInput style={{alignSelf:"center",width: 317, height: 226,  borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15 }} placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true}></TextInput>
                <Pressable
                    style={{

                        paddingTop: 15,
                        width: 319,
                        height: 58,
                        backgroundColor: 'rgba(238, 75, 27, 1)',
                        //alignContent:"center",
                        alignSelf: 'center',
                        alignItems: 'center',
                        borderRadius: 11,
                        marginTop: "5%",
                        marginBottom: 25,
                    }}

                >
                    <Text style={{ fontSize: 25, alignItems: "center" }} >Yes, Cancel</Text>
                </Pressable>


                <Pressable
                    style={{

                        paddingTop: 15,
                        width: 319,
                        height: 58,
                        backgroundColor: 'rgba(255, 255, 255, 1)',
                        borderColor:'rgba(0, 0, 0, 1)',
                        //alignContent:"center",
                        alignSelf: 'center',
                        alignItems: 'center',
                        borderRadius: 11,
                        marginTop: "5%",
                        marginBottom: 25,
                        borderWidth:1
                    }}

                >
                    <Text style={{ fontSize: 25, alignItems: "center" }} >No, Don't cancel</Text>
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
