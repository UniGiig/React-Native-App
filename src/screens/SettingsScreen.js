import { useDispatch } from 'react-redux';
import { logout } from '../redux/reducers/authReducer';
import { Text, View, Alert, Pressable, Image, ScrollView } from "react-native";
import { Entypo } from "@expo/vector-icons";
import { useState } from "react";
import React from 'react';
import { Ionicons, Foundation, SimpleLineIcons, FontAwesome } from '@expo/vector-icons';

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
                cancelable: true,
            }
        );


    const data = [
        {
            name: "Account Info",
            destination: "",
            iconUrl: <Ionicons name="person" size={24} color="red" />
        },
        {
            name: "Saved Gigs",
            destination: "",
            iconUrl: <FontAwesome name="flag" size={24} color="red" />
        },
        {
            name: "Notification Preferences",
            destination: "",
            iconUrl: <FontAwesome name="bell" size={24} color="red" />
        },
        {
            name: "Login & Security",
            destination: "",
            iconUrl: <Entypo name="lock" size={24} color="red" />
        },
        {
            name: "Data & Privacy",
            destination: "",
            iconUrl: <Ionicons name="md-person-sharp" size={24} color="red" />
        },
        {
            name: "Support",
            destination: "",
            iconUrl: <Foundation name="lightbulb" size={24} color="red" />
        },
        {
            name: "Close your account",
            destination: "Close Account",
            iconUrl: <FontAwesome name="flag" size={24} color="red" />
        }
    ]

    return (
        <ScrollView style={{ alignSelf: 'center' }}>
            <View style={{ width: 388, height: 307, backgroundColor: "rgba(233, 27, 27, 1)", borderRadius: 15 }}>
                <Text style={{ color: "white", fontSize: 21, fontWeight: '600', alignSelf: "center", marginTop: 30, marginBottom: 30 }}>Account</Text>
                <Image style={{ alignSelf: "center", marginTop: "10%%", width: 100, height: 100 }} source={require('../../assets/Ellipse11392-removebg-preview.png')} />
                <Text style={{ color: "white", fontSize: 17, fontWeight: '700', marginTop: 30, alignSelf: "center" }}>William Jones </Text>
            </View>

            {data.map(item => (
                <View style={{ flexDirection: "row", marginTop: 30, marginLeft: 20, justifyContent: 'space-between' }}>
                    <View style={{flexDirection: 'row'}}>
                        {item.iconUrl}
                        <Text style={{ fontSize: 15, fontWeight: 500, textAlign: 'left', paddingLeft: '18%' }}>{item.name}</Text>
                    </View>
                    <Pressable onPress={() => navigation.navigate(item.destination)}>
                        <SimpleLineIcons name="arrow-right" size={24} color="black" />
                    </Pressable>
                </View>
            ))}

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
                onPress={showAlert}
            >

                <Text style={{ fontSize: 25, alignItems: "center" }}>Log Out</Text>
            </Pressable>
        </ScrollView>


    );
}