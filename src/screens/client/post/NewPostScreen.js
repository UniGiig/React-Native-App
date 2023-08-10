import { useEffect, useState } from 'react';
import { View, Text, TextInput, time, Pressable, Switch, StyleSheet, Image, Alert, KeyboardAvoidingView } from 'react-native';
import { ScrollView } from 'react-native';
import Svg, { G, Path } from "react-native-svg";
import DateTimePicker from '@react-native-community/datetimepicker';
import apis, { boringApiPostRequest } from '../../../api_services/apis.js';
import { endpoints } from '../../../api_services/endpoints.js'
import { fontSize } from '../../../constants/responsive.js';
import DropDownPicker from 'react-native-dropdown-picker';
import { setCategory, updateGigInfo } from '../../../redux/reducers/postScreenReducer.js';
import { useDispatch } from 'react-redux';
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import constants from '../../../constants/constants.js';
import * as Location from "expo-location";
import { colors } from '../../../constants/colors.js';
import { LinearGradient } from 'expo-linear-gradient';
import { SharedStyles } from '../../SharedStyles.js';

export default function PostScreen({ navigation, route }) {
    const [gigTitle, setGigTitle] = useState('');
    const [gigDescription, setGigDescription] = useState('');
    const [gigService, setGigService] = useState('');
    const [gigPrice, setGigPrice] = useState(0);
    const [date, setDate] = useState(new Date())
    const [flexDate, setFlexDate] = useState(true)
    const [isPriceNegotiable, setIsPriceNegotiable] = useState(false)
    const [showNumber, setShowNumber] = useState(false)
    const [showAddress, setShowAddress] = useState(false)
    const [endDate, setEndDate] = useState(new Date())
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('onetime');
    const [items, setItems] = useState([
        { label: 'Monthly', value: 'monthly' },
        { label: 'Weekly', value: 'weekly' },
        { label: 'Daily', value: 'daily' },
        { label: 'One Time', value: 'onetime' }
    ]);
    const [location, setLocation] = useState({})
    const [address, setAddress] = useState(route?.params?.address || '')

    const [changes, setChanges] = useState(0)

    const dispatch = useDispatch()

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
            <ScrollView keyboardDismissMode='interactive' keyboardShouldPersistTaps='handled' automaticallyAdjustKeyboardInsets={true}>
                <View style={{ alignItems: "center", flexGrow: 1, width: '100%', marginLeft: "auto", marginRight: "auto" }}>
                    <TextInput style={{ width: '75%', borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingVertical: 15 }} placeholder="Gig Title" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} onChangeText={setGigTitle}></TextInput>
                    <TextInput style={{ width: '75%', height: 96, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15 }} placeholder="Gig Description" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={setGigDescription}></TextInput>
                    <View style={{ flexDirection: "row" }}>
                        <Text style={{ color: '#000000', fontSize: 13, fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13 }}>Flexible with Date and Time </Text>
                        <Switch
                            value={flexDate}
                            onValueChange={() => setFlexDate(!flexDate)}
                        />
                    </View>

                    <View style={{ flexDirection: "row" }}>
                        <Text style={{ fontSize: 13, fontWeight: 500 }}>Start Time</Text>

                        <DateTimePicker
                            mode="date"
                            value={date}
                            onChange={(event, newDate) => setDate(newDate)}
                        />
                        <DateTimePicker
                            mode="time"
                            value={date}
                            // Can be simplified a bit, but this works and is a clean
                            onChange={(event, time) => setDate(new Date(new Date(date.getTime()).setHours(time.getHours(), time.getMinutes(), time.getSeconds(), time.getMilliseconds())))}
                        />
                    </View>
                    <View style={{ flexDirection: "row" }}>
                        <Text style={{ fontSize: 13, fontWeight: 500 }}>  End Time</Text>
                        <DateTimePicker
                            mode="date"
                            value={endDate}
                            onChange={(event, newEndDate) => setEndDate(newEndDate)}
                        />
                        <DateTimePicker
                            mode="time"
                            value={endDate}
                            // Can be simplified a bit, but this works and is a clean
                            onChange={(event, time) => setEndDate(new Date(new Date(endDate.getTime()).setHours(time.getHours(), time.getMinutes(), time.getSeconds(), time.getMilliseconds())))}
                        />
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
                        containerStyle={{ width: "80%" }}
                    />
                    <TextInput style={{ width: '75%', height: 53, flexShrink: 0, borderRadius: 8, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.22)", marginTop: 15, paddingLeft: 15, paddingTop: 15 }} placeholder="Price $" placeholderTextColor={"rgba(0, 0, 0, 0.45)"} multiline={true} onChangeText={setGigPrice} inputMode='decimal' />
                    <View style={styles.switches}>
                        <Text style={{ color: "#000", fontSize: fontSize(15), fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13 }}>Price Negotiable </Text>
                        <Switch
                            value={isPriceNegotiable}
                            onValueChange={() => setIsPriceNegotiable(!isPriceNegotiable)}
                        />
                    </View>

                    <View style={styles.switches}>
                        <Text style={{ color: "#000", fontSize: fontSize(15), fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13, }}>Show my number </Text>
                        <Switch
                            value={showNumber}
                            onValueChange={() => setShowNumber(!showNumber)}
                        />
                    </View>


                    <View style={styles.switches}>
                        <Text style={{ color: "#000", fontSize: fontSize(15), fontStyle: "normal", fontWeight: 500, lineHeight: 34, letterSpacing: 0.13 }}>Show Gig Address </Text>

                        <Switch
                            value={showAddress}
                            onValueChange={() => setShowAddress(!showAddress)}
                        />
                    </View>

                    {showAddress &&
                        <View style={{ justifyContent: "center", width: '80%', flexDirection: 'row'}}>
                            <GooglePlacesAutocomplete
                                enablePoweredByContainer={false}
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
                    <Pressable
                        style={{
                            width: '80%',
                            borderRadius: 11,
                            marginTop: "5%",
                            marginBottom: 25,
                            overflow: "hidden",
                        }}
                        onPress={() => {
                            if (!(gigTitle && gigPrice && gigDescription && (!showAddress || address))) {
                                Alert.alert("One or more required fields are missing");
                                return
                            }
                            dispatch(updateGigInfo({
                                title: gigTitle,
                                description: gigDescription,
                                dateTimeFlexible: flexDate,
                                startDate: JSON.stringify(date),
                                endDate: JSON.stringify(endDate),
                                recurring: value,
                                price: gigPrice,
                                priceNegotiable: isPriceNegotiable,
                                showNumber: showNumber,
                                showAddress: showAddress,
                                address
                            }))
                            navigation.navigate('Review Post')
                        }}
                    >
                        <LinearGradient {...colors.LINEAR_GRADIENT} style={SharedStyles.linearGradientButton}>
                            <Text style={{ fontSize: 25, alignItems: "center" }} >Next</Text>
                        </LinearGradient>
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
