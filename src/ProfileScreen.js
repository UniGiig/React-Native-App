import { 
    ScrollView, 
    Text} from 'react-native';
import { AntDesign, FontAwesome, Ionicons, Entypo } from '@expo/vector-icons';
import React from 'react';
import * as Font from 'expo-font';


export default function ProfileScreen({ navigation, route }) {

    React.useEffect(() => {
        const loadDependencies = async () => {
            await Font.loadAsync({
                'Poppins': require('../assets/Poppins-Regular.ttf'),
                'Mazzard': require('../assets/MazzardM-Regular.otf'),
                'MazzardBold': require('../assets/MazzardH-SemiBold.otf')
            });
            
        };
        loadDependencies();
    }, []);

    return (
        <ScrollView style={{alignContent:"center",paddingRight:20,paddingLeft:20, flexGrow: 1}} contentContainerStyle={{alignItems:"center"}}>
            <Text style={{fontSize:30, alignContent:"center",justifyContent:"center",alignItems:"center",flexGrow: 1}}>Volodymr S.<AntDesign name="checkcircle" size={24} color="lightblue" /> </Text>
            <Text style={{fontSize:15, paddingTop:15}}><Entypo name="location-pin" size={24} color="black" />Lviv, Ukraine</Text>
            <Text style={{fontSize:15,paddingTop:15}}><AntDesign name="star" size={24} color="black" /><AntDesign name="star" size={24} color="black" /><AntDesign name="star" size={24} color="black" /><AntDesign name="star" size={24} color="black" /><AntDesign name="star" size={24} color="black" />5.00</Text>
            <Text style={{paddingTop:15,fontSize:17}}>Having 3 years of experience in the web development, my main objective is to make sure that the client's requirements are met at the best possible level, providing the highest quality, standards, compatibility and creative ideas</Text>
            
            <Text style={{paddingTop:0,fontSize:17}}>I just love to code and do it with a passion for</Text>
            <Text style={{color:'green'}}>More</Text>
           
            <Text style={{fontSize:20,paddingTop:15}}>Work History</Text>
            <Text style={{fontSize:20,paddingTop:15}}>Completed jobs (3)</Text>
            
            <Text>___________________________</Text>
            <Text style={{fontSize:30,fontWeight:'bold'}}>Reviews (2)</Text>
            <Text style={{paddingTop:15,color:"green",fontSize:20,fontWeight:"bold"}}>Coop Web Developer</Text>
            <Text style={{paddingTop:5,color:"green",fontSize:20,fontWeight:"bold"}}><AntDesign name="star" size={24} color="green" /><AntDesign name="star" size={24} color="green" /><AntDesign name="star" size={24} color="green" /><FontAwesome name="star-half-full" size={24} color="green" /> 3.5</Text>
            <Text style={{paddingTop:25}}>___________________________</Text>
            <Text style={{paddingTop:15,color:"green",fontSize:20,fontWeight:"bold"}}>Need developers for new database driven website</Text>
            <Text style={{paddingTop:5,color:"green",fontSize:20,fontWeight:"bold"}}><AntDesign name="star" size={24} color="green" /><AntDesign name="star" size={24} color="green" /><AntDesign name="star" size={24} color="green" /><AntDesign name="star" size={24} color="green" /><AntDesign name="star" size={24} color="green" />5.0</Text>
            <Text style={{fontSize:17}}>"Vlad helped us out with the UI of a very particular website - he was smart and always willing to help. We will work with him again"</Text>
            <Text style={{fontSize:20,fontWeight:"bold"}}>Freelancer's response</Text>
            <Text style={{paddingTop:20,fontSize:17}}>"Thank you Vincent. It was a pleasure for me working with you!"</Text>


        </ScrollView>
       
        
    );
}