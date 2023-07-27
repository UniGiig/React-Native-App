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
import { AntDesign } from '@expo/vector-icons';
import Svg, { Path, Circle } from "react-native-svg";

  
export default function ChangePasswordScreen({ navigation }) {
    const [description,setDescription] = useState('')

    
    return (
        <ScrollView>
        <View style={{}}>
        <Svg
                width={22}
                height={21}
                viewBox="0 0 22 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <Path
                    d="M14.123 5.25l-5.25 5.25 5.25 5.25"
                    stroke="#000"
                    strokeWidth={2}
                />
            </Svg>
            <Text style={{fontSize:18,fontWeight:600,fontWeight:600,alignSelf:"center",marginTop:30}}>Change Password</Text>
            <View style={{flexDirection:"column",marginLeft:20,marginTop:30}}>
            <Text style={{fontSize:15,fontWeight:500}}><AntDesign name="lock" size={24} color="#EC3229" />Old Password</Text>
            <TextInput style={{width: 315, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 3, paddingLeft: 15, paddingTop: 15}} placeholder="Enter Here" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} ></TextInput>
            </View>
            <View style={{flexDirection:"column",marginLeft:20,marginTop:30}}>
            <Text style={{fontSize:15,fontWeight:500}}><AntDesign name="lock" size={24} color="#EC3229" />New Password</Text>
            <TextInput style={{width: 315, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 3, paddingLeft: 15, paddingTop: 15}} placeholder="Enter Here" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} ></TextInput>
            </View>
            <View style={{flexDirection:"column",marginLeft:20,marginTop:30}}>
            <Text style={{fontSize:15,fontWeight:500}}><AntDesign name="lock" size={24} color="#EC3229" />Repeat Password</Text>
            <TextInput style={{width: 315, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 3, paddingLeft: 15, paddingTop: 15}} placeholder="Enter Here" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} ></TextInput>
            </View>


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
                        marginLeft:20
                    }}

                >

                    <Text style={{ fontSize: 25,fontWeight:600, alignItems: "center",color:"white" }} >Change</Text>
                </Pressable>






           
        </View>
        </ScrollView>
        
        
    );
}
