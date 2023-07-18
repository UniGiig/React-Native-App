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
      const {gigtitle,gigdescription,gigservice,gigprice,date,isDateTimeFlexible} = route.params
      const [title, setTitle] = useState('')
    return (
        <ScrollView>
        <View style={{paddingRight:20,paddingLeft:20,alignItems:"center",marginTop:60}} >
        {/* <ScrollView contentContainerStyle={{alignItems: 'center'}}> */}
        <Text style={{fontWeight:"bold",fontSize:30,paddingBottom:30,paddingTop:10}}>Review and Hire</Text>
        <Image source={require('../../Ellipse11126.png')}    />
        <Text style={{fontSize:17,fontWeight:'bold',paddingBottom:10,paddingTop:10}}>{gigtitle}</Text>
        <Text style={{paddingTop:20,fontSize:20,fontWeight:"bold",paddingBottom:1}}>{gigdescription}</Text>
        <Text style={{fontSize:20,fontWeight:'bold',paddingBottom:10}}>{gigservice}</Text>
       
        <View style={{flexDirection:"row",justifyContent:"space-between", width: "100%"}}>
        <Text style={{color:"red",fontWeight:'bold',fontSize:16,alignSelf:'flex-start'}}></Text>
        
        </View>

        <View style={{alignSelf:"flex-start",fontSize:20,justifyContent: "space-between",height:"20%",marginBottom:30,paddingBottom:30}}>

        <View style={{flexDirection:"row",fontSize:20,paddingBottom:15}}>
        <Text style={{fontSize:20,paddingBottom:15,fontWeight:700,letterSpacing:0.16,color:'rgba(242,101,72,1)'}}>${gigprice}/hr</Text>
        <Text style={{fontSize:20,paddingBottom:15,fontWeight:"bold"}}>{(isDateTimeFlexible ===true) ?'     Negotiable':'    not Negotiable'}</Text>
            
            
        </View>   


        
        <Text style={{fontSize:20,paddingBottom:15}}>Duration: 3 hours</Text>

        <View style={{flexDirection:"row",fontSize:20,fontWeight:400,lineHeight:34,letterSpacing:0.13,paddingBottom:20}}>
       
        <Text style={{fontSize:20,paddingBottom:15}}><AntDesign name="calendar" size={24} color="black" /> {date.toLocaleDateString()}                          </Text>
        <Text style={{fontSize:20}}><AntDesign name="clockcircleo" size={24} color="black"/>{date.toLocaleTimeString().slice(0,-6)} </Text>
        </View>
        <Text style={{fontSize:20}}><Entypo name="map" size={20} color="black" /> 124 Street, USA</Text>

        

        </View>
        <TextInput placeholder="Comments" value={title} onChangeText={setTitle} style={{marginTop:35,marginBottom:15,fontSize: fontSize(15),height:verticalScale(100),width:undefined,alignSelf:'stretch',borderRadius:10,borderWidth:1,borderColor:"gray",paddingLeft:10}} />
        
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
                onPress={()=>{
                    apis.postApiCall(endpoints.applyGig, {
                        gigId: '649c6ce45530364b4b9c244d'

                    },
                    {headers: {Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NGE1ZDAyMzU1YmZhZTU2OGQ5MjEzOTMiLCJhY2NvdW50TGV2ZWwiOjEsInBsYXRmb3JtIjoiaW9zIiwiaWF0IjoxNjg5NzA5ODcxLCJleHAiOjE3MDUyNjE4NzF9.sYlZNjGsaVGJh76U_FIpQEDwP8yv97SxSuhR46J7w3M"}},
                    (res)=>{
                        console.log('good');
                        console.log(res)
                        console.log(res.data)
                    },(error)=>{
                        if (error.response) {
                            // The request was made and the server responded with a status code
                            // that falls out of the range of 2xx
                            console.log("Read this");
                            console.log(error.response.data);
                            console.log(error.response.status);
                            console.log(error.response.headers);
                          } else if (error.request) {
                            // The request was made but no response was received
                            // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
                            // http.ClientRequest in node.js
                            console.log("Serverside error");
                            console.log(error.request);
                          } else {
                            console.log("Our problem");
                            // Something happened in setting up the request that triggered an Error
                            console.log('Error', error.message);
                          }

                          
                    })
                    
                   
                }}

            >

                <Text style={{fontSize:25, alignItems:"center"}}>Post</Text>
            </Pressable>



          











        {/* </ScrollView> */}
        </View>
        </ScrollView>
       
        
    );
}

