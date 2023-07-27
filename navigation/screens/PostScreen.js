// import * as React from 'react';
/*import { View, Text, TextInput, StyleSheet,Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { fonts } from '@rneui/base';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import Checkbox from 'expo-checkbox';
import Constants from 'expo-constants';
import GooglePlacesAutocomplete from 'react-google-places-autocomplete';
import { color } from 'react-native-reanimated';
import { fontSize,verticalScale } from '../constants/responsive';
export default function PostScreen({ navigation }) {
    const apiKey = Constants.expoConfig.extra.apiKey

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    const [date, setDate] = useState(new Date());
    const [time, setTime] = useState(new Date())

    const [showNumber, setShowNumber] = useState(false)
    const [showAddress, setShowAddress] = useState(false)
    const [showRecurring, setShowRecurring] = useState(false)
    const [ShowNegotiable,setNegotiable]= useState(false)

    const [address, setAddress] = useState('')

    return (
        <View style={{ flex: 1,padding:10 }}>
            
          
         

                <TextInput placeholder="Gig Title" value={title} onChangeText={setTitle} style={{fontSize: fontSize(15),height:verticalScale(100),width:undefined,alignSelf:'stretch',borderRadius:10,borderWidth:1,borderColor:"gray"}} />
                <TextInput placeholder="Gig Description" value={description} onChangeText={setDescription} style={{fontSize: fontSize(15),height:verticalScale(100),width:undefined,alignSelf:'stretch',borderRadius:10,borderWidth:1,borderColor:"gray"}} />
                <Text style={{ fontSize: 20, paddingTop: 50 }}>When do you need it?</Text>

                <View style={{flexDirection: 'row'}}>
                    <Checkbox value={showRecurring} onValueChange={setShowRecurring}/>
                    <Text style={styles.option}> Flexible with Date and Time</Text>
                </View>
                {Platform.OS == 'android' ?
                    (<><Text style={styles.option}> <FontAwesome name="square" size={24} color="black" /> Date</Text>
                        <DateTimePicker
                            mode="date"
                            value={date}
                            onChange={(event, date) => setDate(date)}
                        />
                        <Text style={styles.option}> <FontAwesome name="square" size={24} color="black" /> Time</Text>
                        <DateTimePicker
                            mode="time"
                            value={time}
                            onChange={(event, time) => setTime(time)}
                        />
                    </>)
                    : (<>
                        <Text style={styles.option}> <FontAwesome name="square" size={24} color="black" /> Date and Time</Text>
                        <DateTimePicker
                            mode="datetime"
                            value={date}
                            onChange={(event, date) => setDate(date)}
                        />
                    </>)
                }
           
                <Text style={{ fontSize: 20 }}>Price: $20</Text>
                <Text style={{fontSize:15}}><Checkbox value={ShowNegotiable} onValueChange={setNegotiable}/> Negotiable</Text>
                <Text style={{fontSize: 15}}><Checkbox value={showNumber} onValueChange={setShowNumber} /> Show my phone number</Text>
                <Text style={{fontSize: 15}}><Checkbox value={showAddress} onValueChange={setShowAddress} /> Show my adress</Text>

                <View style={{paddingTop: 17 }}>
                    <View style={{flexDirection: 'row'}}>
                        <Ionicons name="location-outline" size={24} color="black" />
                        {/* <GooglePlacesAutocomplete style={{ fontSize: 15, fontWeight: "bold" }} 
                            value={address} onValueChange={setAddress} placeholder='Address' 
                            autoComplete='street-address' textContentType='fullStreetAddress'
                            onPress={(data, details = null) => {
                                // 'details' is provided when fetchDetails = true
                                console.log(data, details);
                              }}
                            query={{
                                key: apiKey,
                                language: 'en'
                            }}/> */
                        {/* <GooglePlacesAutocomplete apiKey={apiKey} /> */}
                        /*
                    </View>
                    <Text style={{ fontSize: 15, fontWeight: "bold" }}>Review</Text>
                    <Text onPress  ={() => {navigation.navigate('ReviewPost')}}>❌</Text>
                    
                    
                </View>




        </View>



    );
}

*/
import * as React from 'react';
import { View, Text, Image, ScrollView, Button,TextInput,time,Pressable, Switch,StyleSheet } from 'react-native';
import Svg, { Path, Circle } from "react-native-svg";
import { LinearGradient } from 'expo-linear-gradient';
import Constants from 'expo-constants'
import * as Font from 'expo-font';
import AppLoading from 'expo-app-loading';
import DateTimePicker from '@react-native-community/datetimepicker';

import { DimensionsSwitch } from "react-native";
import { AntDesign } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';
import apis from '../../api_services/apis.js';
import { endpoints } from '../../api_services/endpoints.js'
import Checkbox from 'expo-checkbox';
import { fontSize } from '../constants/responsive.js';
import DropDownPicker from 'react-native-dropdown-picker';
import { useEffect, useCallback,useState } from "react";
import { Entypo } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';
// npm install --save react-native-safe-area
export default function PostScreen({ navigation }) {


//     const [address, showAddress] = useState("fetching ...");
//   useEffect(() => {
//     (async () => {
//       let { status } = await Location.requestForegroundPermissionsAsync();
//       if (status !== "granted") {
//         setErrorMsg("Permission to access location was denied");
//         return;
//       }

//       let location = await Location.getCurrentPositionAsync({});
//       setLocation(location);
//       console.log(JSON.stringify(location))
//       fetchLocation(location)
//     })();
//   }, []);

//   let text = "Waiting..";
//   if (errorMsg) {
//     text = errorMsg;
//   } else if (location) {
//     text = JSON.stringify(location);
//   }

//   async function fetchLocation(location) {
//     const { coords } = location

//     const response = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${coords.latitude},${coords.longitude}&key=AIzaSyAs7fOivQeVLBR5tYjM_3VIMq9p9k0nqSo`);
//     const jsonData = await response.json();
//     //alert(JSON.stringify(jsonData))
//     console.log(JSON.stringify(jsonData.results[0]['formatted_address']))
//     setAddress(JSON.stringify(jsonData.results[2]['formatted_address']));
//     jsonData.results[0].address_components.forEach(element => {
//       console.log(element)
//       if (element.types.includes("postal_code")) {



//         // setAddress(element.long_name)



//       }

//     });
//   }


    const [IsReady, SetIsReady] = React.useState(false);
    const [gigtitle,SetGigTitle] = React.useState('');
    const [gigdescription,Setgigdescription] = React.useState('');
    const [gigservice,Setgigservice] = React.useState('');
    const [gigprice,SetgigPrice] = React.useState(0);
    const [date, setDate] = React.useState(new Date())
    const [flexDate,setFlexDate]=React.useState(true)
    const [isPriceNegotiable, setIsPriceNegotiable] = React.useState(false)
    const [showNumber, setShowNumber] = React.useState(false)
    const [showAddress, setShowAddress] = React.useState(false) 
    const [enddate, setEndDate] = React.useState(new Date())
    const [endtime, setEndTime] = React.useState(new Date())



    
    const [open, setOpen] = React.useState(false);
    const [value, setValue] = React.useState(null);
    const [items, setItems] = React.useState([
    {label: 'Monhly', value: 'monthly'},
    {label: 'weekly', value: 'weekly'},
    {label: 'daily', value: 'daily'}
  ]);

    return (

        <>

            <ScrollView>
            <View style={{width: 35, height: 35, borderRadius: 100, borderWidth: 1, borderStyle: "solid", borderColor: "#000", marginTop: 25, marginLeft: 25, justifyContent: "center", alignItems: "center"}}>
            <Svg
                width={22}
                height={21}
                viewBox="0 0 22 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <Path
                    d="M14.123 5.25l-5.25 5.25 5.25 5.25"
                    stroke="#000"
                    strokeWidth={2}
                />
            </Svg>
            </View>
            <View style={{ flex: 1, alignItems: "center", position: "absolute", top: 25, left: 0, right: 0, marginLeft: "auto", marginRight: "auto"}}>
                <Text style={{color: "#263238", fontSize: 18,  fontStyle: "normal", fontWeight: 600, lineHeight: 34, letterSpacing: 0.18}}>Post a Gig</Text>
                <TextInput style={{width: 332, height: 60, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15}} placeholder="Gig Title" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={SetGigTitle}></TextInput>
                <TextInput style={{width: 332, height: 96, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15}} placeholder="Gig Description" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={Setgigdescription}></TextInput>
                <View style={{flexDirection:"row"}}>
                <Text style={{color:'#000000',fontSize:13,fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13,fontSize:15}}>Flexible with Date and Time </Text>
                <Switch
                value={flexDate}
                onValueChange={()=>setFlexDate(!flexDate)}
                
                />
                </View>
               
                {/* <Image source={require('../../Group1171276720.png')} style={{width:47,height:27,flexShrink:0}}  /> */}
                <View style={{flexDirection:"row"}}>
                <Text style={{fontSize:13,fontWeight:500,fontSize:15}}>Start Time</Text>
                {/* <Text style={{color:"rgba(0,0,0,0.45",fontSize:13,fontFamily:"Poppins",fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13}}>Choose Date/Time <AntDesign name="calendar" size={24} color="#F26647" /></Text>
                <Text style={{color:"rgba(0,0,0,0.45",fontSize:13,fontFamily:"Pxoppins",fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13}}>Choose Time <AntDesign name="calendar" size={24} color="#F26647" /></Text> */}

                {Platform.OS == 'android' ?
                
                    (<>
                        <DateTimePicker
                            mode="date"
                            value={date}
                            onChange={(event, date) => setDate(date)}
                        />
                        <DateTimePicker
                            mode="time"
                            value={time}
                            onChange={(event, time) => setTime(time)}
                        />
                    </>)
                    : (<>
                        <DateTimePicker
                            mode="datetime"
                            value={date}
                            onChange={(event, date) => setDate(date)}
                        />
                    </>)
                }
                


         


              
                </View>
                <View style={{flexDirection:"row"}}>
                    <Text style={{fontSize:13,fontWeight:500,fontSize:15}}>End Time</Text>
                {Platform.OS == 'android' ?
                    (<>
                        <DateTimePicker
                            mode="date"
                            value={enddate}
                            onChange={(event, enddate) => setEndDate(enddate)}
                        />
                        <DateTimePicker
                            mode="time"
                            value={time}
                            onChange={(event, endtime) => setEndTime(endtime)}
                        />
                    </>)
                    : (<>
                        <DateTimePicker
                            mode="datetime"
                            value={date}
                            onChange={(event, enddate) => setEndDate(enddate)}
                        />
                    </>)
                }



                </View>
             
                <DropDownPicker
                  open={open}
                  placeholder='How often do you need this service?'
                  value={Setgigservice}
                  items={items}
                  setOpen={setOpen}
                  setValue={setValue}
                  setItems={setItems}
                  style={{width:332,height:45,flexShrink:0,borderRadius:8,borderWidth:1,borderStyle:"solid",borderColor:"rgba(0, 0, 0, 0.22)",marginTop:15,marginLeft:30,paddingLeft:15,paddingTop:15}}
                  />



               


             
                <TextInput style={{width: 332, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15}} placeholder="Price $" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={SetgigPrice}></TextInput>
                <View style={styles.switches}>
                    <Text style={{color:"#000",fontSize:fontSize(13),fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13,fontSize:15}}>Price Negotiable </Text>
                    <Switch
                    value={isPriceNegotiable}
                    onValueChange={()=>setIsPriceNegotiable(!isPriceNegotiable)}
                    // style={{alignSelf: 'flex-end'}}
                    />
                </View>
              
                <View style={styles.switches}>
                    <Text style={{color:"#000",fontSize:fontSize(15),fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13,}}>Show my number </Text>
                    <Switch
                    value={showNumber}
                    onValueChange={()=>setShowNumber(!showNumber)}
                    // style={{alignSelf: 'flex-end'}}
                    />
                </View>
                
                <View style={styles.switches}>
                    <Text style={{color:"#000",fontSize:fontSize(15),fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13}}>Show Gig Address </Text>

                    

                    
                    <Switch
                    value={showAddress}
                   xP onValueChange={()=>setShowAddress(!showAddress)}
                    // style={{alignSelf: 'flex-end'}}
                    />
                </View> 
                {showAddress &&
                    <View style={{justifyContent:"center"}}>
                    <Image style={{width:342,height:53,alignSelf:"center"}} source={require('../../Rectangle34626616.png')}  />
                    <Text style={{position:"relative",alignSelf:"center",bottom:30,right:100}}>124 Street USA</Text>
                    <Text style={{position:"relative",alignSelf:"center",bottom:50,right:-150}}><Entypo name="location-pin" size={24} color="black" /></Text>
                    </View>
                }
                {/* <View style={{lexDirection:"row",justifyContent:"center"}}>
            <Image style={{alignSelf:"center",marginTop:50}}source={require('../../bxs_user.png')}  />
            <Image style={{position:"relative",alignSelf:"center",bottom:20,right:-20}}source={require('../../flat-color-icons_plus.png')}  />

            </View> */}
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
                    marginTop:15,
                    marginBottom:25,
                    

                }}
                onPress={()=>{
                    apis.postApiCall(endpoints.postGig,{
                        
                        title: gigtitle,
                        category:gigdescription,
                        address:gigservice,
                        price:gigprice,
                        isShowMobileNo:true,
                        isShowLocation:true,
                        dateTime:date,
                        isDateTimeFlexible:flexDate,
                        endDateTime:enddate,
                        address:"fdfd"



                        
                    },{headers: {Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NGE1ZDAyMzU1YmZhZTU2OGQ5MjEzOTMiLCJhY2NvdW50TGV2ZWwiOjEsImlhdCI6MTY4ODU4ODMyMywiZXhwIjoxNzA0MTQwMzIzfQ.0NJNmXAPEBVL1SRVq5JQuriEEqEkff5vGL6hloZZzDk"}},(res)=>{
                        console.log('good');
                        console.log(res)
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
                    
                    navigation.navigate('ReviewPost', {gigtitle,gigdescription,gigservice,gigprice,date,isDateTimeFlexible:flexDate})
                }}

            >

                <Text style={{fontSize:25, alignItems:"center"}} >Next</Text>
            </Pressable>
                
                <Text>❌</Text>





            </View>
            </ScrollView>
        </>
    );
}




const styles = StyleSheet.create({
    option: { fontSize: 20 },
    switches: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: "55%"
    }
})



