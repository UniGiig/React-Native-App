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

const styles = StyleSheet.create({
    option: { fontSize: 20 }
})
*/
import * as React from 'react';
import { View, Text, Image, ScrollView, Button,TextInput,time } from 'react-native';
import Svg, { Path, Circle } from "react-native-svg";
import { LinearGradient } from 'expo-linear-gradient';
import Constants from 'expo-constants'
import * as Font from 'expo-font';
import AppLoading from 'expo-app-loading';
import DateTimePicker from '@react-native-community/datetimepicker';

import { Dimensions } from "react-native";
import { AntDesign } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';

// npm install --save react-native-safe-area

export default function PostScreen({ navigation }) {
    const [IsReady, SetIsReady] = React.useState(false);
    const [date, setDate] = React.useState(new Date())
    const LoadFonts = async () => {
      await Font.loadAsync({
        'Poppins': require('./Poppins-Regular.ttf'),
      });
      // await request(PERMISSIONS.IOS.LOCATION_ALWAYS);      
    };

    if (!IsReady) {
      return (
        <AppLoading
          startAsync={LoadFonts}
          onFinish={() => SetIsReady(true)}
          onError={() => {}}
        />
      );
    }

    return (
        <>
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
                <Text style={{color: "#263238", fontSize: 18, fontFamily: "Poppins", fontStyle: "normal", fontWeight: 600, lineHeight: 34, letterSpacing: 0.18}}>Post a Gig</Text>
                <TextInput style={{width: 332, height: 60, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 25, paddingLeft: 15, paddingTop: 15}} placeholder="Gig Title" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true}></TextInput>
                <TextInput style={{width: 332, height: 96, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 25, paddingLeft: 15, paddingTop: 15}} placeholder="Gig Description" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true}></TextInput>
                <Text style={{color:'#000000',fontSize:13,fontFamily:'Poppins',fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13}}>Flexible with Date and Time <FontAwesome name="toggle-on" size={24} color="#F26647" /></Text>
                {/* <Image source={require('../../Group1171276720.png')} style={{width:47,height:27,flexShrink:0}}  /> */}
                <View style={{flexDirection:"row"}}>
                <Text style={{color:"rgba(0,0,0,0.45",fontSize:13,fontFamily:"Poppins",fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13}}>Choose Date/Time <AntDesign name="calendar" size={24} color="#F26647" /></Text>
                {/* <Text style={{color:"rgba(0,0,0,0.45",fontSize:13,fontFamily:"Poppins",fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13}}>Choose Time <AntDesign name="calendar" size={24} color="#F26647" /></Text> */}
                <DateTimePicker
                            mode="datetime"
                            value={date}
                            onChange={(e, date) => setDate(date)}
                        />



              
                </View>
                <TextInput style={{width: 332, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 10, paddingLeft: 15, paddingTop: 15}} placeholder="How often do you need the service?" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true}></TextInput>
             
                <TextInput style={{width: 332, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 10, paddingLeft: 15, paddingTop: 15}} placeholder="Price?" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true}></TextInput>
                <Text style={{color:"#000",fontSize:13,fontFamily:"Poppins",fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13,alignSelf:"right",paddingLeft:20}}>Negotiable                                                  <Ionicons name="checkbox" size={24} color="#F26647" /></Text>
              
                <Text style={{color:"#000",fontSize:15,fontFamily:"Poppins",fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13,alignSelf:"right",paddingLeft:20}}>Show my number                               <FontAwesome name="toggle-on" size={24} color="#F26647" /></Text>
                <Text style={{color:"#000",fontSize:15,fontFamily:"Poppins",fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13,alignItems:"right",alignContent:"right",alignSelf:"right",paddingLeft:20}}>Show Gig Address                             <FontAwesome name="toggle-on" size={24} color="#F26647" /></Text>
                <Text onPress  ={() => {navigation.navigate('ReviewPost')}}>❌</Text>








                




            </View>
        </>
    );
}