import { Text, View, FlatList, TouchableOpacity,Pressable,Image } from "react-native";

import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useState } from "react";
import { useEffect, useCallback } from "react";
import {SafeAreaView, StyleSheet, TextInput} from 'react-native';
import React from 'react';


  
export default function SetupScreen({ navigation }) {
   

    
    return (
        <View style={{marginLeft:20}}>

           <Text style={{color:"#263238",fontSize:25,fontFamily:"Maxxard",fontWeight:600,lineHeight:34,letterSpacing:0.25,paddingTop:25}}>Setup Profile</Text>
           <Text style={{color:"rgba(26,28,31,0.58)",fontSize:13,fontFamily:"Poppins",fontWeight:400,lineHeight:27}}>This information needs to be accurate</Text>
           <View style={{lexDirection:"row",justifyContent:"center"}}>
           <Image style={{alignSelf:"center",marginTop:50}}source={require('../../bxs_user.png')}  />
           <Image style={{position:"relative",alignSelf:"center",bottom:20,right:-20}}source={require('../../flat-color-icons_plus.png')}  />

           </View>
     
           <TextInput style={{width: 319, height: 58, flexShrink: 0, borderRadius: 9, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)",border:0.5, marginTop: 15, paddingLeft: 15, paddingTop: 15}} placeholder="Legal First Name" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true}></TextInput>
           <TextInput style={{width: 319, height: 58, flexShrink: 0, borderRadius: 9, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)",border:0.5, marginTop: 15, paddingLeft: 15, paddingTop: 15}} placeholder="Legal Last Name" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true}></TextInput>

           <TextInput style={{width: 319, height: 58, flexShrink: 0, borderRadius: 9, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)",border:0.5, marginTop: 15, paddingLeft: 15, paddingTop: 15}} placeholder="Zipcode" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true}></TextInput>

           <TextInput style={{width: 319, height: 58, flexShrink: 0, borderRadius: 9, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)",border:0.5, marginTop: 15, paddingLeft: 15, paddingTop: 15}} placeholder="Phone Number" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true}></TextInput>

           <Pressable
                style={{

                    paddingTop: 15,
                    width: 319,
                    height: 58,
                    backgroundColor: '#F26647',
                    //alignContent:"center",
                    alignSelf:'center',
                    alignItems:'center',
                    borderRadius:11,
                    marginTop:15,
                    marginBottom:25,
                    marginRight:50
                    

                }}
                

            >

                <Text style={{fontSize:25, alignItems:"center"}} >Next</Text>
            </Pressable>
           





        </View>
        
        
    );
}
