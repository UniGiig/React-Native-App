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


export default function ProfileScreen({ navigation,route}) {
      const {gigtitle,gigdescription,gigservice,gigprice,date,isDateTimeFlexible} = route.params
      const [title, setTitle] = useState('')
    return (
        <ScrollView>
        <View style={{paddingRight:20,paddingLeft:20,alignItems:"center",marginTop:60}} >
        {/* <ScrollView contentContainerStyle={{alignItems: 'center'}}> */}
        <Text onPress  ={() => {navigation.navigate('ReviewHire', route.params)}}>📍</Text>
        <Text style={{fontWeight:"bold",fontSize:30,paddingBottom:30,paddingTop:10}}>Review</Text>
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

            >

                <Text style={{fontSize:25, alignItems:"center"}}>Post</Text>
            </Pressable>



          











        {/* </ScrollView> */}
        </View>
        </ScrollView>
       
        
    );
}

