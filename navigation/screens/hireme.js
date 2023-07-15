import { Text, View, FlatList, TouchableOpacity,Pressable,Image } from "react-native";

import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useState } from "react";
import { useEffect, useCallback } from "react";
import {SafeAreaView, StyleSheet, TextInput} from 'react-native';
import React from 'react';
import { ScrollView } from "react-native-gesture-handler";


  
export default function HiremeScreen({ navigation }) {
    const [description,setDescription] = useState('')

    
    return (
        <ScrollView>
        <View style={{marginLeft:20}}>

            <Text style={{fontSize:25,fontFamily:"Mazzard",paddingTop:30,fontWeight:600,lineHeight:34,letterSpacing:0.25}}>Why Hire You ?</Text>
            <Text style={{paddingTop:20,color:'gray',fontSize:15}}>Tell us about yourself, your skills etc.</Text>
            {/* <Image source={require('../Problemsolving-pana 1.png')}/> */} 
            <TextInput
             value={description}
             onChangeText={setDescription}
             multiline
             numberOfLines={10}
             maxLength={40}
             style={{}}
             />
             <Image style={{alignSelf:"center",width:187,height:187}} source={require('../../question_mark.png')}  />
             <TextInput style={{width: 310, height: 319, flexShrink: 0, borderRadius: 9, marginRight:15,borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingTop: 15,alignSelf:"center"}} placeholder="Type Here" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true}></TextInput>
             <Pressable
                style={{

                    paddingTop: 10,
                    width: 300,
                    height: 50,
                    backgroundColor: '#F26647',
                    //alignContent:"center",
                    alignSelf:'center',
                    alignItems:'center',
                    borderRadius:11,
                    marginTop:15,
                    
                    
                    

                }}

            >

                <Text style={{fontSize:25, alignItems:"center",color:'white'}} onPress  ={() => {navigation.navigate('ReviewStudent')}}>Agree & Sign Up</Text>
            </Pressable>


            
           





        </View>
        </ScrollView>
        
        
    );
}
