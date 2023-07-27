import { Text, View, FlatList, TouchableOpacity,Pressable,Image } from "react-native";

import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useState } from "react";
import { useEffect, useCallback } from "react";
import {SafeAreaView, StyleSheet, TextInput} from 'react-native';
import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import UploadImage from './UploadImage';
import { ScrollView } from "react-native-gesture-handler";
import * as ImagePicker from 'expo-image-picker';

  
export default function HiremeScreen({ navigation }) {
    const [description,setDescription] = useState('')

    
    return (
        <ScrollView>
        <View style={{marginLeft:20}}>



            <Text style={{alignSelf:"center",fontSize:18,fontWeight:600,lineHeight:34,letterSpacing:0.18,wordWrap:"break-word",marginBottom:30}}>Account Info</Text>

            <View style={{justifyContent:"center"}}>

            <Image style={{alignSelf:"center",width:187,height:187}} source={require('../../Ellipse11401.png')}  />
            {/* <UploadImage/> */}
            <Image style={{position:"relative",alignSelf:"center",bottom:20,right:-75,width:50,height:50}}source={require('../../flat-color-icons_plus.png')}  />




            </View>
            <Text style={{color:'#E91B1B',fontSize:14,fontWeight:500,lineHeight:34,letterSpacing:0.14}}>Name</Text>
            <TextInput style={{width: 315, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 3, paddingLeft: 15, paddingTop: 15}} placeholder="William Jones" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} ></TextInput>
            <Text style={{color:'#E91B1B',fontSize:14,fontWeight:500,lineHeight:34,marginTop:19}}>About Me</Text>
            <TextInput style={{width: 315, height: 143, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 3, paddingLeft: 15, paddingTop: 15}}  placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} ></TextInput>
            <Text style={{color:'#E91B1B',fontSize:14,fontWeight:500,lineHeight:34,letterSpacing:0.14,marginTop:19}}>Email Address</Text>
            <TextInput style={{width: 315, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 3, paddingLeft: 15, paddingTop: 15}} placeholder="william53@gmail.com" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} ></TextInput>
            <Text style={{color:'#E91B1B',fontSize:14,fontWeight:500,lineHeight:34,letterSpacing:0.14,marginTop:19}}>Phone Number</Text>
            <TextInput style={{width: 315, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 3, paddingLeft: 15, paddingTop: 15}} placeholder="+1 4343 0054" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} ></TextInput>
            <Text style={{color:'#E91B1B',fontSize:14,fontWeight:500,lineHeight:34,letterSpacing:0.14,marginTop:19}}>Address</Text>
            <TextInput style={{width: 315, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 3, paddingLeft: 15, paddingTop: 15}} placeholder="34 Street Nela, USA" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} ></TextInput>
            <Pressable
                    style={{

                        paddingTop: 15,
                        width: 319,
                        height: 58,
                        backgroundColor: '#F26647',
                        // backgroundColor:"linearGradient(rgba(242, 102, 71, 1), rgba(233, 27, 27, 1))",

                        alignItems: 'center',
                        borderRadius: 11,
                        marginTop: 50,
                        marginBottom: 25,



                    }}

                // onPress={handleNext}


                >

                    <Text style={{ fontSize: 25,fontWeight:600, alignItems: "center",color:"white" }} >Update</Text>
                </Pressable>



            









           


            
           





        </View>
        </ScrollView>
        
        
    );
}
