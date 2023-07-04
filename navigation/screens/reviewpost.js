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


export default function ProfileScreen({ navigation }) {
    const [title, setTitle] = useState('')
    return (
        <View style={{paddingRight:20,paddingLeft:20}} >
        <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center'}}>
        <Text style={{fontWeight:"bold",fontSize:30,paddingBottom:30}}>Review</Text>
        <Image source={require('../../Ellipse11126.png')}style={{paddingBottom:30}}  />
        <Text style={{paddingTop:20,fontSize:20,fontWeight:"bold",paddingBottom:20}}>Miekie K.</Text>
        <Text style={{fontSize:20,fontWeight:'bold',paddingBottom:20}}>Help me to arrange party for my friend's Birthday</Text>
        <Text style={{fontWeight:'bold',alignSelf:"flex-end"}}>Immediately</Text>
        <View style={{flexDirection:"row",justifyContent:"space-between", width: "100%"}}>
        <Text style={{color:"red",fontWeight:'bold',fontSize:16,alignSelf:'flex-start',paddingTop:20}}>$45/hr</Text>
        <Text style={{fontWeight:'bold',fontSize:16,alignSelf:'flex-end',paddingTop:20}}>Negotiable</Text>
        </View>
        <Text style={{fontSize:16,alignSelf:'right',paddingTop:20}}>Duration: 3 hours</Text>
        <Text style={{fontSize:16,alignSelf:'right',paddingTop:20}}>Flexible</Text>
        <Text style={{fontSize:16,alignSelf:'right',paddingTop:20}}>124 Street, USA</Text>
        <TextInput placeholder="Comments" value={title} onChangeText={setTitle} style={{fontSize: fontSize(15),height:verticalScale(100),width:undefined,alignSelf:'stretch',borderRadius:10,borderWidth:1,borderColor:"gray"}} />
        <Text style={{paddingBottom:20}}></Text>
        <Pressable
                style={{

                    paddingTop: 10,
                    width: 300,
                    height: 50,
                    backgroundColor: 'red',
                    //alignContent:"center",
                    alignSelf:'center',
                    alignItems:'center',
                    borderRadius:60,
                    

                }}

            >

                <Text style={{fontSize:25, alignItems:"center"}}>Post</Text>
            </Pressable>











        </ScrollView>
        </View>
       
        
    );
}

