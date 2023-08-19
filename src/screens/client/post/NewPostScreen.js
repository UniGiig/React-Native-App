import { useEffect, useState } from 'react';
import { View, Text, TextInput, time, Pressable, Switch, StyleSheet, Image, Alert, KeyboardAvoidingView } from 'react-native';
import { ScrollView } from 'react-native';
import Svg, { G, Path } from "react-native-svg";
import DateTimePicker from '@react-native-community/datetimepicker';
import apis, { boringApiPostRequest } from '../../../api_services/apis.js';
import { endpoints } from '../../../api_services/endpoints.js'
import { fontSize, verticalScale, windowWidth ,moderateScale} from '../../../constants/responsive.js';
import DropDownPicker from 'react-native-dropdown-picker';
import { setCategory, updateGigInfo } from '../../../redux/reducers/postScreenReducer.js';
import { useDispatch } from 'react-redux';
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import constants from '../../../constants/constants.js';
import * as Location from "expo-location";
import { colors } from '../../../constants/colors.js';
import { LinearGradient } from 'expo-linear-gradient';
import { SharedStyles } from '../../SharedStyles.js';
import Checkbox from 'expo-checkbox';
import { router } from 'expo-router';
export default function PostScreen({ navigation, route }) {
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
    const [address, setAddress] = useState(route?.params?.address || '')

    const [changes, setChanges] = useState(0)
    const dispatch = useDispatch()


    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('onetime');
    const [items, setItems] = useState([
        { label: 'Monthly', value: 'monthly' },
        { label: 'Weekly', value: 'weekly' },
        { label: 'Daily', value: 'daily' },
        { label: 'One Time', value: 'onetime' }
    ]);
    const [location, setLocation] = useState({})

    const getCurrentLocation = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
            setErrorMsg("Permission to access location was denied");
            return;
        }

        let location = await Location.getCurrentPositionAsync({});
        setLocation(location);
        console.log("1");
        console.log(JSON.stringify(location))
    }

    useEffect(() => {
        (async () => {
            if (location?.coords) {
                const { coords } = location
                console.log(location);

                // It's free, but it's slow
                const response = await Location.reverseGeocodeAsync(coords)
                console.log(response);
                console.log('end api2')

                console.log(response[0])
                setAddress(response[0].name + ', ' + response[0].street + ', ' + response[0].city)
            }
        })()
    }, [location?.coords?.latitude, location?.coords?.longitude])


    return (
        <>


            <ScrollView style={{ flex: 1, width: windowWidth, paddingHorizontal: moderateScale(30), backgroundColor: 'white' }}>

                <View style={{ flex: 1 }}>
                    {/* <Text style={{ color: "#263238", fontSize: 18, fontStyle: "normal", fontWeight: 600, lineHeight: 34, letterSpacing: 0.18 }}>Post a Gig</Text> */}
                    <TextInput style={{ fontSize: fontSize(10), width: '100%', height: verticalScale(40), flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15 }} placeholder="Gig Title" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={SetGigTitle}></TextInput>
                    <TextInput style={{ fontSize: fontSize(10), width: '100%', height: verticalScale(76), flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15 }} placeholder="Gig Description" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={Setgigdescription}></TextInput>
                    <View style={{ flexDirection: "row", width: "100%", justifyContent: "space-between", marginVertical: verticalScale(10) }}>
                        <Text style={{ color: '#000000', fontSize: 13, fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13 }}>Flexible with Date and Time </Text>
                        <Switch

                            value={flexDate}
                            onValueChange={() => setFlexDate(!flexDate)}

                        />
                    </View>

                    {/* <Image source={require('../../Group1171276720.png')} style={{width:47,height:27,flexShrink:0}}  /> */}
                    <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: verticalScale(10) }}>
                        <Text style={{ fontSize: fontSize(12), fontWeight: 200 }}>Start Time</Text>
                        {/* <Text style={{color:"rgba(0,0,0,0.45",fontSize:13,fontFamily:"Poppins",fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13}}>Choose Date/Time <AntDesign name="calendar" size={24} color="#F26647" /></Text>
                 <Text style={{color:"rgba(0,0,0,0.45",fontSize:13,fontFamily:"Pxoppins",fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13}}>Choose Time <AntDesign name="calendar" size={24} color="#F26647" /></Text> */}

                        {Platform.OS == 'android' ?
                            (<>
                                <DateTimePicker
                                minimumDate={new Date()}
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
                                minimumDate={new Date()}
                                    mode="datetime"
                                    value={date}
                                    onChange={(event, date) => setDate(date)}
                                />
                            )
                        }
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: verticalScale(10) }}>
                    <Text style={{ fontSize: fontSize(12), fontWeight: 200 }}>End Time</Text>
                        {Platform.OS == 'android' ?
                            (<>
                                <DateTimePicker
  minimumDate={new Date(date)}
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
  minimumDate={new Date(date)}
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
                        style={{ width: "100%%", height: 45, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, alignSelf: 'center' }}
                        containerStyle={{ width: "100%" }}
                    />
                    <TextInput style={{ width: 332, height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15 }} placeholder="Price $" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={SetgigPrice}></TextInput>
                    <View style={{ width: '50%', flexDirection: "row", justifyContent: "flex-start", marginTop: verticalScale(20), alignItems: "center" }}>
                        <Text style={{ color: "#000", fontSize: fontSize(12), fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13 }}>Price Negotiable </Text>

                        <Checkbox

                            value={isPriceNegotiable}
                            onValueChange={() => setIsPriceNegotiable(!isPriceNegotiable)}
                            color={isPriceNegotiable ? 'black' : undefined}
                        />
                    </View>

                    <View style={styles.switches}>
                        <Text style={{ color: "#000", fontSize: fontSize(12), fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13, }}>Show my number </Text>
                        <Switch
                            value={showNumber}
                            onValueChange={() => setShowNumber(!showNumber)}
                        // style={{alignSelf: 'flex-end'}}
                        />
                    </View>


                    <View style={styles.switches}>
                        <Text style={{ color: "#000", fontSize: fontSize(12), fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13 }}>Show Gig Address </Text>




                        <Switch
                            value={showAddress}
                            xP onValueChange={() => setShowAddress(!showAddress)}
                        />
                    </View>

                    {showAddress &&
                        <View style={{ paddingTop:verticalScale(3),borderWidth:1,borderRadius:moderateScale(10),borderColor:colors.BLACK,alignItems:'center',justifyContent: "center", width: undefined,alignSelf:'stretch',marginTop:verticalScale(20), flexDirection: 'row'}}>
                            <GooglePlacesAutocomplete
                                enablePoweredByContainer={true}
                                query={{ key: constants.googleAPIKey, language: "en" }} // that is Aarav's API token
                                onPress={(data, detail) => {
                                    setAddress(data.description)
                                    console.log(data)
                                }}
                                
                                placeholder={"Address"} // text input placeholder attribute goes here
                                textInputProps={{
                                    value: address,
                                    defaultValue: address,
                                    onChangeText: newAddress => {
                                        console.log(newAddress)
                                        console.log(address)
                                        changes > 0 && setAddress(newAddress)
                                        setChanges(c => c+1)
                                    }
                                }}
                            />
                            {/* <TextInput {...{
                                value: address,
                                defaultValue: address,
                                onChangeText: newAddress => {
                                    console.log(newAddress)
                                    console.log(address)
                                    setAddress(newAddress)
                                }
                                }} 
                            /> */}
                            <Svg
                                width={24}
                                height={24}
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{
                                    padding: "2%",
                                    margin: "3%"
                                }}
                                onPress={getCurrentLocation}
                            >
                                <G fill="#000" fillOpacity={0.73}>
                                    <Path d="M12 20.25c-4.55 0-8.25-3.7-8.25-8.25S7.45 3.75 12 3.75s8.25 3.7 8.25 8.25-3.7 8.25-8.25 8.25zm0-15c-3.72 0-6.75 3.03-6.75 6.75s3.03 6.75 6.75 6.75 6.75-3.03 6.75-6.75S15.72 5.25 12 5.25z" />
                                    <Path d="M12 15.75c-2.07 0-3.75-1.68-3.75-3.75 0-2.07 1.68-3.75 3.75-3.75 2.07 0 3.75 1.68 3.75 3.75 0 2.07-1.68 3.75-3.75 3.75zm0-6c-1.24 0-2.25 1.01-2.25 2.25s1.01 2.25 2.25 2.25 2.25-1.01 2.25-2.25S13.24 9.75 12 9.75zM12 4.75c-.41 0-.75-.34-.75-.75V2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM4 12.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75zM12 22.75c-.41 0-.75-.34-.75-.75v-2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM22 12.75h-2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75z" />
                                </G>
                            </Svg>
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


                            if (!gigtitle || !gigprice || !gigdescription) {
                                Alert.alert("One or more required fields are missing");

                            }
                            else {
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
        marginTop: verticalScale(10),
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: "100%"
    }
})
