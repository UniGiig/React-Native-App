import { Text, View, FlatList, TouchableOpacity,Pressable,Image } from "react-native";

import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useState } from "react";
import { useEffect, useCallback } from "react";
import {SafeAreaView, StyleSheet, TextInput} from 'react-native';
import React from 'react';


  
export default function HiremeScreen({ navigation }) {
    const [description,setDescription] = useState('')

    
    return (
        <View>

            <Text style={{fontSize:30,paddingTop:30}}>Why Hire You?</Text>
            <Text style={{paddingTop:20,color:'gray',fontSize:15}}>Tell us about yourself, your skills etc.</Text>
            {/* <Image source={require('../Problemsolving-pana 1.png')}/> */} 
            <TextInput
             value={description}
             onChangeText={setDescription}
             multiline
             numberOfLines={10}
             maxLength={40}
             style={{padding:10}}
             />
             <Image source={require('../../question_mark.png')}  />

            
            <Pressable
                style={{

                    paddingTop: 10,
                    width: 300,
                    height: 50,
                    backgroundColor: 'orange',
                    //alignContent:"center",
                    alignSelf:'center',
                    alignItems:'center',
                    borderRadius:60

                }}

            >

                <Text style={{fontSize:25, alignItems:"center"}}>Next</Text>
            </Pressable>






        </View>
        
        
    );
}
