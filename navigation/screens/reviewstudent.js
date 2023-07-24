import { Text, View, FlatList, TouchableOpacity,Pressable,Image } from "react-native";

import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useState } from "react";
import { useEffect, useCallback } from "react";
import {SafeAreaView, StyleSheet, TextInput} from 'react-native';
import React from 'react';
import { ScrollView } from "react-native-gesture-handler";


  
export default function ReviewStudent({ navigation }) {
    const [description,setDescription] = useState('')

    
    return (
        <ScrollView>
        <View style={{marginLeft:20,marginRight:20}}>

        <View style={{lexDirection:"row",justifyContent:"center"}}>
        <Image style={{alignSelf:"center",width:93,height:93,marginTop:100}} source={require('../../teenyicons_tick-circle-solid.png')}  />
            <Image style={{position:"relative",alignSelf:"center",bottom:150,right:-10}}source={require('../../groupdots.png')}  />

            </View>

        
        <Text style={{textAlign:"center",color: 'rgba(0, 0, 0, 0.75)', fontSize: 21, fontWeight: '600',lineHeight: 31, wordWrap: 'break-word',marginTop:-60}}>Review and Apply</Text>
        <Text style={{textAlign:"center",fontSize:14,marginTop:30,justifyContent:"center",fontWeight:400,lineHeight:24,}}>Don't worry, you wont be billed unil your task is complete</Text>
        <View style={{marginLeft:25,marginRight:20,width:324,height:204,borderRadius:10,justifyContent:"center",backgroundColor: "rgb(235,235,235)",borderShadow:10}}>

            <View style={{flexDirection:"row",marginTop:-10}}>


            <Text style={{fontSize:15,marginLeft:10,fontWeight:600,lineHeight:24,paddingTop:20,marginRight:30}}>Help me to arrange party for my friend's birthday</Text>
            <Image style={{width:58,height:58,marginTop:10,marginLeft:-20,alignContent:"center"}} source={require('../../Ellipse11126.png')}  />


            </View>
            <View style={{flexDirection:"row",marginRight:20,fontSize:16,marginTop:20,marginLeft:10}}>
                <Text style={{color:'red',fontSize:16,fontWeight:700}}>$45/hr</Text>
                <Text style={{fontSize:16,fontWeight:400}}>        03 Hours</Text>
                <Text style={{fontSize:16,fontWeight:700}}>                       Miekie K.</Text>


            </View>


            <View style={{flexDirection:"row",marginLeft:10,fontSize:16,marginTop:20,fontSize:13,fontWeight:400,lineHeight:34}}>
                <Text>Thursday June 18,2023 </Text>
                <Text>                9:00 AM PDT </Text>


            



            </View>





        </View>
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
                    marginTop:50,
                    marginBottom:25,
              
                    

                }}

                // onPress={handleNext}
                

            >

                <Text onPress={() => {navigation.navigate("StudentHomeScreen")}} style={{fontSize:25, alignItems:"center"}} >Submit</Text>
            </Pressable>


           



        </View>
        </ScrollView>
        
        
    );
}
