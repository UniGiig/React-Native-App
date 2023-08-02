import { useDispatch } from 'react-redux';
import { logout } from '../redux/reducers/authReducer';

// export default function SettingsScreen() {

//     return (
//         <>
//             <Text>
//                 Hello! You have succesfully logged in.
//                 SettingsScreen
//             </Text>
//             <Button 
//                 onPress={() => {
//                     dispatch(logout())
//                 }}
//                 title="Log out"
//             />
//         </>
//     )
// }

// const styles = StyleSheet.create({
// })
import { Text, View, Alert, FlatList, TouchableOpacity, Pressable, Image } from "react-native";

import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useState } from "react";
import { useEffect, useCallback } from "react";
import { SafeAreaView, StyleSheet, TextInput } from 'react-native';
import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
// import UploadImage from './UploadImage';
import { ScrollView } from "react-native-gesture-handler";
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { SimpleLineIcons } from '@expo/vector-icons';
import { Foundation } from '@expo/vector-icons';

export default function HiremeScreen({ navigation }) {
    const [description, setDescription] = useState('')
    
    const dispatch = useDispatch()

    const showAlert = () =>
        Alert.alert(
            'Are you sure you want to log out?',
            '',
            [
                {
                    text: 'Confirm',
                    isPreferred: true,
                    style: 'default',
                    onPress: () => dispatch(logout()),
                },
                {
                    text: 'Cancel',
                    isPreferred: false,
                    style: 'cancel'
                },
            ], {
                cancelable: false,
            }
        );


    const data = [
            {
                name: "Account Info",
                destination: "",
                iconUrl: <Ionicons name="person" size={24} color="red" />
            },
            {name: "Saved Gigs",
            destination: "",
            iconUrl:<FontAwesome name="flag" size={24} color="red" />},
            {name: "Notification Preferences",
            destination: "",
            iconUrl: <FontAwesome name="bell" size={24} color="red" />},
            {name: "Login & Security",
            destination: "",
            iconUrl: <Entypo name="lock" size={24} color="red" />},
            {name: "Data & Privacy",
            destination: "",
            iconUrl: <Ionicons name="md-person-sharp" size={24} color="red" />},
            {name: "Support",
            destination: "",
            iconUrl: <Foundation name="lightbulb" size={24} color="red" />},
            {name: "Close your account",
            destination: "",
            iconUrl: <FontAwesome name="flag" size={24} color="red" />}
           
        ]


    


        


    

        

    return (
        <ScrollView style={{marginLeft:15}}>
            <View style={{ width: 388, height: 307, backgroundColor: "rgba(233, 27, 27, 1)", borderRadius: 15 }}>
                <Text style={{ color: "white", fontSize: 21, fontWeight: 600, alignSelf: "center", marginTop: 30, marginBottom: 30 }}>Account</Text>
                {/* <Image style={{alignSelf:"center",width:97,height:97}} source={require('../../Ellipse11401.png')}  /> */}
                <Image style={{alignSelf:"center",marginTop:"10%%", width:100,height:100}}source={require('../../assets/Ellipse11392-removebg-preview.png')}  />
                <Text style={{ color: "white", fontSize: 17, fontWeight: 700, marginTop: 30, alignSelf: "center" }}>William Jones </Text>


            </View>



            <View style={{ flexDirection: "row", marginTop: 30, marginLeft: 20, justifyContent: 'space-between', width: 200 }}>
                <Text><Ionicons name="person" size={24} color="red" /></Text>
                <Text style={{ fontSize: 15, fontWeight: 500,marginLeft:"30%" }}>Account Info</Text>
                <Text style={{marginLeft:"74%"}}> <SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>
            </View>

            <View style={{ flexDirection: "row", marginTop: 30, marginLeft: 20, justifyContent: 'space-between', width: 200 }}>
                <Text><FontAwesome name="flag" size={24} color="red" /></Text>
                <Text style={{ fontSize: 15, fontWeight: 500, marginLeft:"30%" }}>Saved Gigs </Text>
                <Text style={{marginLeft:"77%"}}> <SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>

            </View> 

            <View style={{ flexDirection: "row", marginTop: 30, marginLeft: 20, justifyContent: 'space-between', width: 200 }}>
                <Text><FontAwesome name="bell" size={24} color="red" /></Text>
                <Text style={{ fontSize: 15, fontWeight: 500, marginLeft: "30%" }}>Notifications Preferences </Text>
                <Text style={{marginLeft:"72%"}}> <SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>

            </View>


            <View style={{ flexDirection: "row", marginTop: 30, marginLeft: 20, justifyContent: 'space-between', width: 200 }}>
                <Text><Entypo name="lock" size={24} color="red" /></Text>
                <Text style={{ fontSize: 15, fontWeight: 500, marginLeft:"30%" }}>Login & Security </Text>
                <Text style={{marginLeft:"57%"}}> <SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>

            </View>
            <View style={{ flexDirection: "row", marginTop: 30, marginLeft: 20, justifyContent: 'space-between', width: 200 }}>
                <Text><Ionicons name="md-person-sharp" size={24} color="red" /></Text>
                <Text  style={{ fontSize: 15, fontWeight: 500, marginLeft:"30%" }}>Data & Privacy</Text>
                <Text style={{marginLeft:"65%"}}> <SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>

            </View>
            <View style={{ flexDirection: "row", marginTop: 30, marginLeft: 20, justifyContent: 'space-between', width: 210 }}>
                <Text><Foundation name="lightbulb" size={24} color="red" /></Text>
                <Text style={{ fontSize: 15, fontWeight: 500, marginLeft:"30%" }}>Support</Text>
                <Text style={{marginLeft:"85%"}}><SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>

            </View>
            <View style={{ flexDirection: "row", marginTop: 30, marginLeft: 20, justifyContent: 'space-between', width: 200 }}>
                <Text><FontAwesome name="flag" size={24} color="red" /></Text>
                <Text style={{ fontSize: 15, fontWeight: 500, marginLeft: "30%" }}>Close Your Account </Text>
                <Text style={{marginLeft:"42%"}}> <SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>

            </View>
        


            <Pressable
                style={{

                    paddingTop: 10,
                    width: 300,
                    height: 50,
                    //alignContent:"center",
                    alignSelf: 'center',
                    alignItems: 'center',
                    borderRadius: 11,
                    borderWidth: 1,
                    marginTop: 15,
                    borderColor: "black",
                    backgroundColor: "white",

                }}
                // onPress = {() => Alert.alert('Are you sure you want to log out?')}
                onPress={showAlert}
            >

                <Text style={{ fontSize: 25, alignItems: "center" }}>Log Out</Text>
            </Pressable>
        </ScrollView>


    );
}
