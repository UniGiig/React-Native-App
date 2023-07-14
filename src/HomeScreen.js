import { Text, TextInput, View, StyleSheet, Pressable, Image, SafeAreaView } from "react-native";
import React, { Component, useState } from 'react';
import * as Font from 'expo-font';
import Svg, { Path, G } from "react-native-svg"
import * as Location from 'expo-location';

export default function HomeScreen() {
    const [coordinates, setCoordinates] = useState(null);

    React.useEffect(() => {
        const loadDependencies = async () => {
            await Font.loadAsync({
                'Poppins': require('../assets/Poppins-Regular.ttf'),
                'Mazzard': require('../assets/MazzardM-Regular.otf'),
                'MazzardBold': require('../assets/MazzardH-SemiBold.otf')
            });
            setCoordinates(true);
            // let { status } = await Location.requestForegroundPermissionsAsync();
            // if (status == "granted") {
            //     setCoordinates(await Location.getCurrentPositionAsync({}));
            // }
        };
        loadDependencies();
    }, []);

    if (!coordinates) {
        return null;
        console.log("Invalid coordinates")
        console.warn("Oops")
    }

    async function massageOnPress(e) {
        console.log(coordinates);
    }

    return (
     
        <SafeAreaView>

            <Svg
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginLeft: "4%", marginTop: "14%" }}
            >
                <Path d="M3 4h18v2H3V4zm0 7h12v2H3v-2zm0 7h18v2H3v-2z" fill="#000" />
                </Svg>

            <Svg
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginLeft: "12%", marginTop: "-6%" }}
                >
                <G fill="#000" fillOpacity={0.73}>
                    <Path d="M12 20.25c-4.55 0-8.25-3.7-8.25-8.25S7.45 3.75 12 3.75s8.25 3.7 8.25 8.25-3.7 8.25-8.25 8.25zm0-15c-3.72 0-6.75 3.03-6.75 6.75s3.03 6.75 6.75 6.75 6.75-3.03 6.75-6.75S15.72 5.25 12 5.25z" />
                    <Path d="M12 15.75c-2.07 0-3.75-1.68-3.75-3.75 0-2.07 1.68-3.75 3.75-3.75 2.07 0 3.75 1.68 3.75 3.75 0 2.07-1.68 3.75-3.75 3.75zm0-6c-1.24 0-2.25 1.01-2.25 2.25s1.01 2.25 2.25 2.25 2.25-1.01 2.25-2.25S13.24 9.75 12 9.75zM12 4.75c-.41 0-.75-.34-.75-.75V2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM4 12.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75zM12 22.75c-.41 0-.75-.34-.75-.75v-2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM22 12.75h-2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75z" />
                </G>
            </Svg>

            <Image source={require("../assets/ellipse-11043.png")} style={{width: 41, height: 41, borderRadius:41, marginTop:"-8%", marginLeft:"85%"}}></Image>
            
            <Text
                style={{
                    color: 'rgba(0,0,0,0.71)',
                    fontSize: 15,
                    fontStyle: "normal",
                    fontWeight: 600,
                    marginTop: "-7.5%",
                    marginLeft: "20%"
                }}
            >124 Street, USA</Text>

            <TextInput
                style={{
                    display: "flex",
                    width: 288,
                    fontSize: 13,
                    fontStyle: "normal",
                    fontWeight: "400",
                    letterSpacing: -0.08,
                    marginTop: "10%",
                    marginLeft: "10%",
                    borderWidth: 1,
                    borderColor: "black",
                    borderRadius: 12,
                    padding: 5,
                    width: 342,
                    height: 59,
                    marginLeft: "auto",
                    marginRight: "auto"
                }}


                placeholder="Search Services" />

            

            <Pressable onPress={massageOnPress}>
                <View style={{flexDirection: "row", borderRadius: 9, borderWidth: 2, borderStyle: "solid", borderColor: "#EC3229", backgroundColor: "#FFF", width: 125, height: 53, justifyContent: "center", alignItems: "center", marginTop: "8%", marginLeft: "6.5%"}}>
                    <Image source={require("../assets/004-massage.png")} style={{width: 28, height: 28}}></Image>
                    <Text style={{color: "#000", textAlign: "center", fontFamily: "Mazzard", fontSize: 14, fontWeight: 500, marginLeft: 5}}>Massage</Text>
                </View>
            </Pressable>

            <Pressable onPress={massageOnPress}>
                <View style={{flexDirection: "row", borderRadius: 9, borderWidth: 2, borderStyle: "solid", borderColor: "#EC3229", backgroundColor: "#FFF", width: 125, height: 53, justifyContent: "center", alignItems: "center", marginTop: "-12.7%", marginLeft: "45%"}}>
                    <Image source={require("../assets/006-orchard.png")} style={{width: 28, height: 28}}></Image>
                    <Text style={{color: "#000", textAlign: "center", fontFamily: "Mazzard", fontSize: 14, fontWeight: 500, marginLeft: 5}}>Lawn Care</Text>
                </View>
            </Pressable>

            <Text
                style={{
                    color: 'rgba(0,0,0,0.71)',
                    fontSize: 16,
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: 34,
                    letterSpacing: 0.16,
                    marginTop: "5%",
                    marginLeft: "7%"
                }}
            >Jobs You May Like</Text>

            <Text
                style={{
                    textAlign: "center",
                    color: 'white',
                    fontSize: 13,
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: 34,
                    letterSpacing: 0.13,
                    marginTop: "5%",
                    marginLeft: "6.5%",
                    borderWidth: 1,
                    borderRadius: 12,
                    padding: 5,
                    width: 166,
                    height: 48,
                    borderColor: 'rgba(273.5,64.5,49,1)',
                    backgroundColor: 'rgba(273.5, 64.5, 49, 1)'

                }}
            >Most Recent</Text>

            <Text
                style={{
                    textAlign: "center",
                    color: 'rgba(0, 0, 0, 1)',
                    fontSize: 13,
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: 34,
                    letterSpacing: 0.13,
                    marginTop: "-11.56%",
                    marginLeft: "52.5%",
                    borderWidth: 1,
                    borderRadius: 12,
                    padding: 5,
                    width: 166,
                    height: 48,
                    borderColor: 'black'
                }}
            >Best Matches</Text>


            

        </SafeAreaView>
    )
}
