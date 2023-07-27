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
import { Text, View, FlatList, Image, StyleSheet, TouchableOpacity, Pressable } from "react-native";

import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useState } from "react";
import { useEffect, useCallback } from "react";


export default function HomeScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [data, setData] = useState([
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Tutoring',
      isSelected: false,
      source: require('../../003_teaching.png')
    },
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Sports Coaching',
      isSelected: false,
      source:require('../../003_coaching.png')
    }, {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Baby/Pet Care',
      isSelected: false,
      source:require('../../004-baby.png')
    }, {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Driving',
      isSelected: false,
      source:require('../../002-hands.png')
    }, {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Party Helper',
      isSelected: false,
      source:require('../../005-elf.png')
    }, {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Art/Music',
      isSelected: false,
      source:require('../../001-musical-notes.png')
    },
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Personal Assistant',
      isSelected: false,
      source:require('../../008-language.png')
    },
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Senior Support',
      isSelected: false,
      source:require('../../003-social-care.png')
    },
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'College prep',
      isSelected: false,
      source:require('../../002-school.png')
    },
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'House Help',
      isSelected: false,
      source:require('../../006-house-cleaning.png')
    },
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Party Entertainer',
      isSelected: false,
      source:require('../../001-dancer.png')
    },
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'Senior Support',
      isSelected: false,
      source:require('../../001-computer1.png')
    },
    
    
  ])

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
    // text = JSON.stringify(location);
    // text = location;
  }

  async function fetchLocation(location) {
    const { coords } = location

    const response = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${coords.latitude},${coords.longitude}&key=AIzaSyAs7fOivQeVLBR5tYjM_3VIMq9p9k0nqSo`);
    const jsonData = await response.json();
    //alert(JSON.stringify(jsonData))
    console.log(JSON.stringify(jsonData.results[0]['formatted_address']))
    setAddress(jsonData.results[2]['formatted_address']);
    jsonData.results[0].address_components.forEach(element => {
      console.log(element)
      if (element.types.includes("postal_code")) {



        // setAddress(element.long_name)



      }

    });
  }

  function selectTask(index) {
    const temp = data

    for (let i = 0; i < temp.length; i++) {
      if (i == index) {
        temp[i].isSelected = true
      } else {
        temp[i].isSelected = false
      }
    }
    setData([...temp])
  }
  const renderItem = useCallback(({ item, index }) => {
    return <Pressable
      onPress={() => selectTask(index)}

      style={[styles.boxContainer, { backgroundColor: item.isSelected ? "#F26647" : "white" }]}

    >

      <Image resizeMode="contain" source={item.source}/>
      {/* <Image resizeMode="contain" source={require(item.source)}  /> */}
      <Text style={styles.textStyle}>{item.title}</Text>
    </Pressable>
  }, [])


  return (
    <View style={{ flex: 1, paddingHorizontal: 10 }}>

      

      <MaterialIcons name="house" size={30} color="black" />

      <Text >You are in</Text>
      <View style={{ flexDirection: "row" }}>
        <Text style={{ fontWeight: "bold", paddingTop: 6, }}>
          {address}
          <Entypo name="location-pin" size={20} color="black" />
        </Text>
      </View>
      <Text style={{ fontSize: 20,marginTop:20, fontWeight: "bold" }}>
        25 students are available nearby!
      </Text>
      
      <Text style={{ fontSize: 20 }}>Choose a category</Text>


      <FlatList
        numColumns={2}
        data={data}
        style={{ flex: 1, }}
        contentContainerStyle={{ alignItems: 'center' }}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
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

                <Text style={{fontSize:25, alignItems:"center"}}onPress  ={() => {navigation.navigate('PostScreen')}} >Next</Text>
            </Pressable>



    </View>
  );
}

const styles = StyleSheet.create({
  boxContainer: {
    height: 100,
    width:"42%",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.44,
    shadowRadius: 10.32,

    elevation: 16,
    margin: "4%",
    backgroundColor: "#F26647",
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'
  }, textStyle: {
    fontSize: 15, color: "balck"

  }
})