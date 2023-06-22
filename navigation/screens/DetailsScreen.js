// import * as React from 'react';
import { View, Text, TextInput, StyleSheet,Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { fonts } from '@rneui/base';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import Checkbox from 'expo-checkbox';
import Constants from 'expo-constants';
import GooglePlacesAutocomplete from 'react-google-places-autocomplete';

export default function DetailsScreen({ navigation }) {
    const apiKey = Constants.expoConfig.extra.apiKey

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    const [date, setDate] = useState(new Date());
    const [time, setTime] = useState(new Date())

    const [showNumber, setShowNumber] = useState(false)
    const [showAddress, setShowAddress] = useState(false)
    const [showRecurring, setShowRecurring] = useState(false)

    const [address, setAddress] = useState('')

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-start', paddingLeft: 40 }}>
            <Text onPress = {() => Alert.alert('Post a GiG')}>  <MaterialIcons name="house-siding" size={80} color="black" /></Text>
          
            <Text style={{ fontSize: 30, alignContent: "center", alignSelf: "center" }}>Post a GIG</Text>
            <View style={{ justifyContent: "flex-start", alignItems: "flex-start", alignSelf: "flex-start", paddingTop: 60 }}>
                <TextInput placeholder="Gig Title" value={title} onChangeText={setTitle} style={{fontSize: 25, marginBottom: 30}} />
                <TextInput placeholder="Gig Description" value={description} onChangeText={setDescription} style={{fontSize: 15}} />
                <Text style={{ fontSize: 20, paddingTop: 50 }}>When do you need it?</Text>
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
                <View style={{flexDirection: 'row'}}>
                    <Checkbox value={showRecurring} onValueChange={setShowRecurring}/>
                    <Text style={styles.option}> Recurring</Text>
                </View>
                <Text style={{ fontSize: 20 }}>Price: $20</Text>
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
                            }}/> */}
                        {/* <GooglePlacesAutocomplete apiKey={apiKey} /> */}
                    </View>
                    <Text style={{ fontSize: 15, fontWeight: "bold" }}>Review</Text>
                    
                    
                </View>
            </View>



        </View>



    );
}

const styles = StyleSheet.create({
    option: { fontSize: 20 }
})
