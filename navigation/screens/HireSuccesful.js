// import * as React from 'react';
import { 
    View, 
    Text, 
    Alert,
    Button, 
    FlatList,
    Platform,
    TextInput,
    ScrollView,
    StatusBar,
    Switch,
    TouchableWithoutFeedback,Image,Pressable} from 'react-native';
import styled from 'styled-components';
import {StyleSheet} from 'react-native';
import { useState } from 'react';
import { AntDesign, FontAwesome, Ionicons } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { fontSize } from '../constants/responsive';
import {verticalScale } from '../constants/responsive';
import apis from '../../api_services/apis.js';
import {endpoints} from '../../api_services/endpoints.js'


export default function ProfileScreen({ navigation,route}) {
   
    return (
        <ScrollView style={{backgroundColor:"rgba(255, 255, 255, 1)"}}>
            <View style={{marginLeft:20, zIndex: 999999,marginTop:60,marginRight:20,marginLeft:20}}>
            <Image style={{alignSelf:"center",width:187,height:187,marginTop:100}} source={require('../../illus.png')}  />
            <Text style={{fontSize:24,fontWeight:600,alignSelf:"center",marginTop:40,justifyContent:"center"}}>You hired Miekie K. successfully.</Text>
            <Text style={{fontSize:15,fontWeight:400,lineHeight:24,marginTop:30}}>Lorem ipsum dolor sit amet consectetur. Cum viverra turpis elementum curabitur cursus sed vitae sed viverra. </Text>
            <View style={{flexDirection:"row",marginTop:90}}>
                


            <Pressable
                    style={{

                        paddingTop: 15,
                        width: 163,
                        height: 58,
                        backgroundColor: 'rgba(0, 0, 0, 0.88)',
                        //alignContent:"center",
                        alignSelf:'center',
                        alignItems:'center',
                        borderRadius:11,
                        marginTop:15,
                        marginBottom:25,
                        marginRight:11
                        

                        

                    }}
                    

                >

                    <Text style={{fontSize:25, alignItems:"center",fontSize:18,fontWeight:500,color:"rgb(255,255,255)"}} >Back to home</Text>
                </Pressable>

                <Pressable
                    style={{

                        paddingTop: 15,
                        width: 163,
                        height: 58,
                        backgroundColor: 'rgba(242, 102, 71, 1), rgba(233, 27, 27, 1)',
                        //alignContent:"center",
                        alignSelf:'center',
                        alignItems:'center',
                        borderRadius:11,
                        marginTop:15,
                        marginBottom:25,
                        

                        

                    }}
                    

                >

                    <Text style={{fontSize:25, alignItems:"center",fontSize:18,fontWeight:500,color:"rgb(255,255,255)"}} > Chat Now</Text>
                </Pressable>


                </View>




            </View>
        
        </ScrollView>
       
        
    );
}

