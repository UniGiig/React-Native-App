import * as React from 'react';
import { View, Text, Alert,Button, } from 'react-native';

import styled from 'styled-components';
import {StyleSheet} from 'react-native';
import Position from 'react-native/Libraries/Components/Touchable/Position';
import {FlatList,
    Platform,
    ScrollView,
    StatusBar,
    Switch,
    TouchableWithoutFeedback,}from "react-native";

      

const textAlignments = ['auto', 'left', 'right', 'center', 'justify'];

export default function HomeScreen({ navigation }) {
    return (
        
       
        <View style={{ flex: 1, alignItems: 'right', justifyContent: 'center' }}>
            <Text style={[{fontSize:20}]}>Future Searchbar - Algolia API</Text>
            <Text
                onPress={() => alert('This is the "Jobs" screen.')}
                style={[{ fontSize: 30, fontWeight: 'bold',}]}>Jobs you might like</Text>
                

                <Text
                    onPress={() => Alert.alert('Youve applied')}
                    style={{fontSize:50,textAlign: textAlignments[2]}}>✅</Text>
                <Text 
                    onPress={() => Alert.alert('Chat')}
                    style={{fontSize:30}}>💬</Text>


                
                <Text style={{fontSize:15,paddingTop:30}}>Browse jobs that match your experience to a client's hiring preferences. Ordered by most relevant</Text>
                <Text style={{fontSize:15,fontWeight:"bold",fontStyle:"italic" ,paddingRight:30,paddingTop:10,paddingLeft:150,}}>Thursday, June 15, 2023</Text> 
                <Text style={{fontSize:15,fontWeight:"bold",fontStyle:"italic" ,paddingRight:30,paddingTop:60,paddingLeft:150}}>3 hours</Text> 
                <Text style={{fontSize:15,fontWeight:"bold",fontStyle:"italic" ,paddingTop:0,paddingBottom:2}}>$200</Text>
                <Text style={{fontSize:15,fontWeight:"bold",fontStyle:"italic" ,paddingTop:30,paddingBottom:10}}>📍</Text>
                <Text style={{fontSize:15,fontStyle:"italic" ,paddingRight:30,paddingTop:10,paddingLeft:5}}>This is a long term position to write 2 pieces of work a week on celebrity news. 750 words each.</Text> 
                <Text style={{fontSize:15,fontWeight:"bold",fontStyle:"italic" ,paddingRight:30,paddingTop:30,paddingLeft:5}}>✔️Payment verified: $200 spent</Text> 

              
        
        <View style={{ flex: 1, alignItems: 'right', justifyContent: 'center' }}>
            <Text
                onPress={() => Alert.alert('Youve declined')}
                style={{fontSize:50,textAlign: 'left'}}>❌</Text>
                </View>
                



            



                


              

               
               
               
        </View>
        
    );
}
