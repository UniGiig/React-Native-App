import { useState } from 'react';
import { View, Text, TextInput, time, Pressable, Switch, StyleSheet,Image, Alert } from 'react-native';
import { ScrollView } from 'react-native';
import Svg, { Path } from "react-native-svg";
import DateTimePicker from '@react-native-community/datetimepicker';
import apis, { boringApiPostRequest } from '../../api_services/apis.js';
import { endpoints } from '../../api_services/endpoints.js'
import { fontSize } from '../../constants/responsive.js';
import DropDownPicker from 'react-native-dropdown-picker';
import { setCategory, updateGigInfo } from '../../redux/reducers/postScreenReducer.js';
import { useDispatch } from 'react-redux';
import { Entypo } from '@expo/vector-icons';

export default function PostScreen({ navigation }) {
    const [gigtitle, SetGigTitle] = useState('');
    const [gigdescription, Setgigdescription] = useState('');
    const [gigservice, Setgigservice] = useState('');
    const [gigprice, SetgigPrice] = useState(0);
    const [date, setDate] = useState(new Date())
    const [flexDate, setFlexDate] = useState(true)
    const [isPriceNegotiable, setIsPriceNegotiable] = useState(false)
    const [showNumber, setShowNumber] = useState(false)
    const [showAddress, setShowAddress] = useState(false)
    const [enddate, setEndDate] = useState(new Date())
    const [endtime, setEndTime] = useState(new Date())

    const dispatch = useDispatch()


    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('onetime');
    const [items, setItems] = useState([
        { label: 'Monthly', value: 'monthly' },
        { label: 'Weekly', value: 'weekly' },
        { label: 'Daily', value: 'daily' },
        { label: 'One Time', value: 'onetime'}
    ]);

    return (
        <>


            <ScrollView>
            <View style={{ width: 35, height: 35, borderRadius: 100, borderWidth: 1, borderStyle: "solid", borderColor: "#000", marginTop: 25, marginLeft: 25, justifyContent: "center", alignItems: "center" }}>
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
            <View style={{ flex: 1, alignItems: "center", position: "absolute", top: 25, left: 0, right: 0, marginLeft: "auto", marginRight: "auto" }}>
                <Text style={{ color: "#263238", fontSize: 18, fontStyle: "normal", fontWeight: 600, lineHeight: 34, letterSpacing: 0.18 }}>Post a Gig</Text>
                <TextInput style={{ width: 332, height: 60, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15 }} placeholder="Gig Title" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={SetGigTitle}></TextInput>
                <TextInput style={{ width: 332, height: 96, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15 }} placeholder="Gig Description" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={Setgigdescription}></TextInput>
                <View style={{ flexDirection: "row" }}>
                    <Text style={{ color: '#000000', fontSize: 13, fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13 }}>Flexible with Date and Time </Text>
                    <Switch
                        value={flexDate}
                        onValueChange={() => setFlexDate(!flexDate)}

                    />
                </View>

                {/* <Image source={require('../../Group1171276720.png')} style={{width:47,height:27,flexShrink:0}}  /> */}
                <View style={{ flexDirection: "row" }}>
                    <Text style={{ fontSize: 13, fontWeight: 500 }}>Start Time</Text>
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
                        : (
                            <DateTimePicker
                                mode="datetime"
                                value={date}
                                onChange={(event, date) => setDate(date)}
                            />
                        )
                    }
                </View>
                <View style={{ flexDirection: "row" }}>
                    <Text style={{ fontSize: 13, fontWeight: 500 }}>  End Time</Text>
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
                    value={value}
                    items={items}
                    setOpen={setOpen}
                    setValue={setValue}
                    setItems={setItems}
                    style={{ width: "80%", height: 45, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, alignSelf: 'center' }}
                    containerStyle={{ width: "80%"}}
                />
                <TextInput style={{ width: 332, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15 }} placeholder="Price $" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={SetgigPrice}></TextInput>
                <View style={styles.switches}>
                    <Text style={{ color: "#000", fontSize: fontSize(13), fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13 }}>Price Negotiable </Text>
                    <Switch
                        value={isPriceNegotiable}
                        onValueChange={() => setIsPriceNegotiable(!isPriceNegotiable)}
                    // style={{alignSelf: 'flex-end'}}
                    />
                </View>

                <View style={styles.switches}>
                    <Text style={{ color: "#000", fontSize: fontSize(15), fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13, }}>Show my number </Text>
                    <Switch
                        value={showNumber}
                        onValueChange={() => setShowNumber(!showNumber)}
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
                
                    <View style={{justifyContent:"center",width:100,height:100,marginBottom:"-15%"}}>
                    <Image style={{width:342,height:53,alignSelf:"center"}} source={require('../../../Rectangle34626616.png')}  />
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
                        alignSelf: 'center',
                        alignItems: 'center',
                        borderRadius: 11,
                        marginTop: "5%",
                        marginBottom: 25,
                    }}
                    onPress={() => {


                        if (!gigtitle  || !gigprice || !gigdescription){
                            Alert.alert("One or more required fields are missing");
                       


                        }
                        else{
                            navigation.navigate('Review Post')
                        }
                        dispatch(updateGigInfo({
                            title: gigtitle,
                            description: gigdescription,
                            dateTimeFlexible: flexDate,
                            startDate: JSON.stringify(date),
                            endDate: JSON.stringify(enddate),
                            recurring: "",
                            price: gigprice,
                            priceNegotiable: isPriceNegotiable,
                            showNumber: showNumber,
                            showAddress: showAddress,
                        }))

                        
                            // navigation.navigate('Review Post')

                        

                        // navigation.navigate('Review Post')
                    }}

                >
                    <Text style={{ fontSize: 25, alignItems: "center" }} >Next</Text>
                </Pressable>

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
