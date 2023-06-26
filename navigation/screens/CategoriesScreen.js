/*import { 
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


        <View style={{flex:1}}>

            <Text><MaterialIcons name="house" size={65}/></Text>
            <Text style={{paddingTop:20}}>You are in</Text>
            <Text style={{fontWeight:"bold",paddingTop:10,paddingRight:100}}>2410 Pomino Way, Pleasanton, CA, 94566, USA <Entypo name="location-pin" size={24} color="red" /></Text>
            <Text style={{fontSize:30,fontWeight:"bold"}}>25 students are available nearby!</Text>
            <Text style={{paddingLeft:200,fontSize:25,fontWeight:"bold"}}>Post a Gig</Text>
            <Text style={{fontSize:20}}>Choose a category</Text>

            <View style={{flexDirection:"row",paddingTop:20,paddingLeft:15,width:'100%',alignSelf:"strech",justifyContent:"space-around"}}>
                <Text>Lawn Care</Text>
                <Text>Massage</Text>

            </View>
            <View style={{flexDirection:"row",paddingTop:20,paddingLeft:15,width:'100%',alignSelf:"strech",justifyContent:"space-around"}}>
                <Text>Yoga Trainer</Text>
                <Text>Tutor</Text>
                
            </View>
            <View style={{flexDirection:"row",paddingTop:20,paddingLeft:15,width:'100%',alignSelf:"strech",justifyContent:"space-around"}}>
                <Text>Helper</Text>
                <Text>PC Repair</Text>
                
            </View>
            <View style={{flexDirection:"row",paddingTop:20,paddingLeft:15,width:'100%',alignSelf:"strech",justifyContent:"space-around"}}>
                <Text>Translator</Text>
                <Text>SPA</Text>
                
            </View>


            



            
            



        </View>
        
        
        
    );    
}
*/
import { Text, View } from "react-native";

import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useState } from "react";
import { useEffect } from "react";
export default function HomeScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const [address, setAddress] = useState("fetching ...");
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Permission to access location was denied");
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
      console.log(JSON.stringify(location))
      fetchLocation(location)
    })();
  }, []);

  let text = "Waiting..";
  if (errorMsg) {
    text = errorMsg;
  } else if (location) {
    text = JSON.stringify(location);
  }

  async function fetchLocation(location){
    const {coords} =location
   
    const response = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${coords.latitude},${coords.longitude}&key=AIzaSyAs7fOivQeVLBR5tYjM_3VIMq9p9k0nqSo`);
    const jsonData = await response.json();
//alert(JSON.stringify(jsonData))
console.log(JSON.stringify(jsonData.results[0]['formatted_address']))
setAddress(JSON.stringify(jsonData.results[0]['formatted_address']));
jsonData.results[0].address_components.forEach(element => {
    console.log(element)
   if (element.types.includes("postal_code")){


       
        setAddress(element.long_name)

    

    }
    
});
}
  

  return (
    <View style={{flex:1,paddingHorizontal:30}}>

        <MaterialIcons name="house" size={30} color="black" />

      <Text >You are in</Text>
      <View style={{flexDirection:"row"}}>
      <Text style={{ fontWeight: "bold", paddingTop: 6,}}>
       {address}
        <Entypo name="location-pin" size={20} color="black" />
      </Text>
      </View>
      <Text style={{ fontSize: 30, fontWeight: "bold" }}>
        25 students are available nearby!
      </Text>
      <Text style={{ paddingLeft: 200, fontSize: 25, fontWeight: "bold" }}>
        Post a Gig
      </Text>
      <Text style={{ fontSize: 20 }}>Choose a category</Text>

      <View
        style={{
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-between",
          paddingHorizontal: 50,
        }}
      >
        <Text>Lawn Care</Text>
        <Text>Massage</Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-between",
          paddingHorizontal: 50,
        }}
      >
        <Text>Yoga Trainer </Text>
        <Text>Tutor</Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-between",
          paddingHorizontal: 50,
        }}
      >
        <Text>Helper </Text>
        <Text>PC Repair</Text>
      </View>
    </View>
  );
}