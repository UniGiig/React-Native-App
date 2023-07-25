import { Text, TextInput, View, StyleSheet, Pressable, Image, SafeAreaView, ScrollView, FlatList, TouchableOpacity} from "react-native";
import React, { Component, useState } from 'react';
import * as Font from 'expo-font';
import Svg, { Path, G, Rect, Circle, Defs, Pattern, Use, Ellipse, LinearGradient, Stop } from "react-native-svg"
import * as Location from 'expo-location';
import apis, {constants } from "./apis";
import { endpoints } from "./endpoints";

export default function InboxScreen() {

    React.useEffect(() => {
        const loadDependencies = async () => {
            await Font.loadAsync({
                'Poppins': require('../assets/Poppins-Regular.ttf'),
                'Mazzard': require('../assets/MazzardM-Regular.otf'),
                'MazzardBold': require('../assets/MazzardH-SemiBold.otf')
            });
            
        };
        //loadDependencies();
    }, []);

    async function applyOnPress(e) {
        return null;

    }

    const data = [
        {
            name: "Code F.",
            category: "Event Mangement",
            description: "Lorem ipsum dolor sit amet consectetur. Lacus sed a sit pretium duis semper nisl mollis. Ultrices suspendisse condimentum rutrum id lacus vitae. Viverra mauris molestie.",
            duration: "23 min"
        }
    ]

    return (
     
        <SafeAreaView>

            <ScrollView contentContainerStyle={{alignContent: "center"}}>

                <View style={{flexDirection: "row", marginTop:"8%", alignContent: "space-between", justifyContent: "space-between"}}>
                    <Text style={{color:"#263238",fontFamily:"Mazzard",fontSize:22,fontStyle:"normal",fontWeight:700,lineHeight:34,letterSpacing:0.22,marginLeft:"8%"}}>Inbox</Text>

                    <View style={{flexDirection: "row"}}>
                        <Svg
                            width={27}
                            height={27}
                            viewBox="0 0 27 27"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            >
                            <Path
                                d="M20.285 18.694l4.818 4.817-1.592 1.592-4.817-4.818a10.08 10.08 0 01-6.319 2.215C6.786 22.5 2.25 17.964 2.25 12.375S6.786 2.25 12.375 2.25 22.5 6.786 22.5 12.375a10.08 10.08 0 01-2.215 6.32zm-2.257-.835a7.85 7.85 0 002.222-5.484A7.874 7.874 0 0012.375 4.5 7.874 7.874 0 004.5 12.375a7.874 7.874 0 007.875 7.875 7.85 7.85 0 005.484-2.222l.17-.169z"
                                fill="#000"
                            />
                        </Svg>

                        <Image source={require("../assets/filter.png")} style={{width:22, height: 22}}></Image>
                    </View>
                </View>

                <View>
                    <TextInput
                        style={{
                            alignSelf: 'center',
                            paddingLeft: 45,
                            display: "flex",
                            fontSize: 13,
                            fontStyle: "normal",
                            fontWeight: "400",
                            letterSpacing: -0.08,
                            marginTop: "6%",
                            borderWidth: 1,
                            borderColor: "rgba(0,0,0,0.49)",
                            background:"#FFF",
                            borderRadius: 7,
                            width: 346,
                            height: 50
                            }}placeholder="Search" />

                    <Svg
                        width={22}
                        height={20}
                        viewBox="0 0 22 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"12%",marginTop:"-8.5%"}}
                        >
                        <Path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M.894 8.75C.894 4.378 4.697.833 9.387.833c4.691 0 8.494 3.545 8.494 7.917 0 1.886-.708 3.618-1.889 4.978l3.284 3.06c.35.326.35.854 0 1.18a.94.94 0 01-1.264 0l-3.284-3.062c-1.46 1.101-3.317 1.76-5.34 1.76-4.691 0-8.494-3.544-8.494-7.916zM9.387 2.5c-3.703 0-6.705 2.798-6.705 6.25S5.684 15 9.387 15c3.704 0 6.706-2.798 6.706-6.25S13.09 2.5 9.387 2.5zm-3.16 2.887a4.628 4.628 0 013.16-1.22c1.234 0 2.353.467 3.161 1.22.35.325.35.853 0 1.179a.94.94 0 01-1.264 0 2.772 2.772 0 00-1.897-.733c-.74 0-1.41.28-1.896.733a.94.94 0 01-1.265 0 .794.794 0 010-1.179z"
                            fill="#000"
                            fillOpacity={0.4}
                        />
                    </Svg>
                </View>

                <FlatList
                    data={data}
                    renderItem={({item}) => <Job data={item} />}
                />

                <View style={{width: 342,height: 170,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop:"4%"}}>
                    <Image source={require("../assets/pfp2.png")} style={{width: 56.624, height: 56.624, marginLeft:"-80%",marginTop:"0%"}}></Image>

                    <Text style={{width:187.566,height:24.773,color:"#000",fontFamily:"Poppins", fontSize:14,fontStyle:"normal",fontWeight:700,marginTop:"-15%",marginLeft:"0%"}}>Thomas E.</Text>

                    <Text style={{color:"#ADAFBB",textAlign:"right",fontFamily:"Sk-Modernist",fontSize:12,fontStyle:"normal",fontWeight:700,marginTop:"-6%",marginLeft:"70%"}}>45 min</Text>

                    <Text style={{width:222.956,height:24.773,color:"rgba(0,0,0,0.81)",fontFamily:"Poppins",fontSize:12,fontStyle:"normal",fontWeight:"700",marginTop:"1.75%",marginLeft:"11%"}}>Interior Designing</Text> 
                
                    <Text style={{width:269,height:95,color:"#000",fontFamily:"Poppins",fontSize:11,fontStyle:"normal",fontWeight:400,lineHeight:16.5,marginLeft:"24.5%"}}>Lorem ipsum dolor sit amet consectetur. Lacus sed a sit pretium duis semper nisl mollis. Ultrices suspendisse.</Text> 
                    
                    <Pressable onPress={applyOnPress}>
                        <Svg
                            width={63}
                            height={28}
                            viewBox="0 0 63 28"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"65%",marginTop:"-7%"}}
                            >
                            <Rect width={63} height={28} rx={6} fill="#474747" />

                            <Text style={{color:"#FFF",fontFamily:"Poppins",fontSize:12,fontStyle:"normal",fontWeight:700,lineHeight:34,letterSpacing:0.12,marginLeft:"25%",marginTop:"-5%"}}>Apply</Text>
                        </Svg>
                    </Pressable>
                    <Svg
                        width={343}
                        height={1}
                        viewBox="0 0 343 1"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"3%"}}
                        >
                        <Path
                            stroke="#000"
                            strokeOpacity={0.04}
                            d="M4.37114e-8 0.5L343 0.50003"
                        />
                    </Svg>

                </View>
                
                <View style={{width: 342,height: 170,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop:"4%"}}>
                    <Image source={require("../assets/pfp3.png")} style={{width: 56.624, height: 56.624, marginLeft:"-80%",marginTop:"0%"}}></Image>

                    <Text style={{width:187.566,height:24.773,color:"#000",fontFamily:"Poppins", fontSize:14,fontStyle:"normal",fontWeight:700,marginTop:"-15%",marginLeft:"0%"}}>Yellam U.</Text>

                    <Text style={{color:"#ADAFBB",textAlign:"right",fontFamily:"Sk-Modernist",fontSize:12,fontStyle:"normal",fontWeight:700,marginTop:"-6%",marginLeft:"70%"}}>56 min</Text>

                    <Text style={{width:222.956,height:24.773,color:"rgba(0,0,0,0.81)",fontFamily:"Poppins",fontSize:12,fontStyle:"normal",fontWeight:"700",marginTop:"1.75%",marginLeft:"11%"}}>Garden Care</Text> 
                
                    <Text style={{width:269,height:95,color:"#000",fontFamily:"Poppins",fontSize:11,fontStyle:"normal",fontWeight:400,lineHeight:16.5,marginLeft:"24.5%"}}>Lorem ipsum dolor sit amet consectetur. Lacus sed a sit pretium duis semper nisl mollis. Ultrices suspendisse condimentum rutrum id lacus vitae. Viverra mauris molestie.</Text> 

                    <Pressable onPress={applyOnPress}>
                        <TouchableOpacity
                            style={{
                                marginLeft:"65%",
                                marginTop:"-7%",
                                width: 63,
                                height: 28,
                                backgroundColor: "#474747",
                                borderRadius: 6,
                                overflow: "hidden",
                            }}
                            >
                            <Text style={{color:"#FFF",fontFamily:"Poppins",fontSize:12,fontStyle:"normal",fontWeight:700,lineHeight:34,letterSpacing:0.12,marginLeft:"25%",marginTop:"-5%"}}>Apply</Text>
                        </TouchableOpacity>
                    </Pressable>

                    <Svg
                        width={343}
                        height={1}
                        viewBox="0 0 343 1"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"3%"}}
                        >
                        <Path
                            stroke="#000"
                            strokeOpacity={0.04}
                            d="M4.37114e-8 0.5L343 0.50003"
                        />
                    </Svg>

                </View>


            </ScrollView>
        
        </SafeAreaView>
    )
    
}

function Job({data}) {
    return (
        <View style={{width: 342,height: 170,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop:"12%"}}>
        <Image source={require("../assets/pfp1.png")} style={{width: 56.624, height: 56.624, marginLeft:"-80%",marginTop:"0%"}}></Image>

        <Text style={{width:187.566,height:24.773,color:"#000",fontFamily:"Poppins", fontSize:14,fontStyle:"normal",fontWeight:700,marginTop:"-15%",marginLeft:"0%"}}>{data.name}</Text>

        <Text style={{color:"#ADAFBB",textAlign:"right",fontFamily:"Sk-Modernist",fontSize:12,fontStyle:"normal",fontWeight:700,marginTop:"-6%",marginLeft:"70%"}}>{data.duration}</Text>

        <Text style={{width:222.956,height:24.773,color:"rgba(0,0,0,0.81)",fontFamily:"Poppins",fontSize:12,fontStyle:"normal",fontWeight:"700",marginTop:"1.75%",marginLeft:"11%"}}>{data.category}</Text> 
    
        <Text style={{width:269,height:95,color:"#000",fontFamily:"Poppins",fontSize:11,fontStyle:"normal",fontWeight:400,lineHeight:16.5,marginLeft:"24.5%"}}>{data.description}</Text> 
        <Pressable onPress={applyOnPress}>
            <TouchableOpacity
                style={{
                    marginLeft:"65%",
                    marginTop:"-7%",
                    width: 63,
                    height: 28,
                    backgroundColor: "#474747",
                    borderRadius: 6,
                    overflow: "hidden",
                }}
                >
                <Text style={{color:"#FFF",fontFamily:"Poppins",fontSize:12,fontStyle:"normal",fontWeight:700,lineHeight:34,letterSpacing:0.12,marginLeft:"25%",marginTop:"-5%"}}>Apply</Text>
            </TouchableOpacity>
        </Pressable>
        <Svg
            width={343}
            height={1}
            viewBox="0 0 343 1"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{marginTop:"3%"}}
            >
            <Path
                stroke="#000"
                strokeOpacity={0.04}
                d="M4.37114e-8 0.5L343 0.50003"
            />
        </Svg>

    </View>
    )
}