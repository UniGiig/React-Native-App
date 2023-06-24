import { 
    View, 
    Text, 
    Alert,
    Button, 
    FlatList,
    Platform,
    ScrollView,
    StatusBar,
    Switch,
    TouchableWithoutFeedback,} from 'react-native';

import styled from 'styled-components';
import {StyleSheet} from 'react-native';
import { AntDesign, FontAwesome, Ionicons } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
export default function HomeScreen({ navigation }) {
    return( 


        <View>

            <Text><MaterialIcons name="house" size={65} color="red" /></Text>
            <Text style={{paddingTop:20}}>You are in</Text>
            <Text style={{fontWeight:"bold",paddingTop:10,paddingRight:100}}>2410 Pomino Way, Pleasanton, CA, 94566, USA <Entypo name="location-pin" size={24} color="black" /></Text>
            <Text style={{fontSize:30,fontWeight:"bold"}}>25 students are available nearby!</Text>
            <Text style={{paddingLeft:200,fontSize:25,fontWeight:"bold"}}>Post a Gig</Text>
            <Text style={{fontSize:20}}>Choose a category</Text>

            <View style={{flexDirection:"row",paddingTop:20,paddingLeft:15}}>
                <Text>Lawn Care                    </Text>
                <Text>Massage</Text>

            </View>
            <View style={{flexDirection:"row",paddingTop:20,paddingLeft:15}}>
                <Text>Yoga Trainer                   </Text>
                <Text>Tutor</Text>
                
            </View>
            <View style={{flexDirection:"row",paddingTop:20,paddingLeft:15}}>
                <Text>Helper                 </Text>
                <Text>PC Repair</Text>
                
            </View>


            



            
            



        </View>
        
        
        
    );    
}