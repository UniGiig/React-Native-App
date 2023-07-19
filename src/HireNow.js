import { Text, TextInput, View, StyleSheet, Pressable, Image, SafeAreaView, ScrollView} from "react-native";
import React, { Component, useState } from 'react';
import * as Font from 'expo-font';
import Svg, { Path, G, Rect, Circle, Defs, Pattern, Use, Ellipse, LinearGradient, Stop } from "react-native-svg"
import * as Location from 'expo-location';

export default function HireNow() {

    React.useEffect(() => {
        const loadDependencies = async () => {
            await Font.loadAsync({
                'Poppins': require('../assets/Poppins-Regular.ttf'),
                'Mazzard': require('../assets/MazzardM-Regular.otf'),
                'MazzardBold': require('../assets/MazzardH-SemiBold.otf')
            });
            
        };
        loadDependencies();
    }, []);

    return (
     
        <SafeAreaView>

            <ScrollView>

                <View>
                    <Svg
                        width={35}
                        height={35}
                        viewBox="0 0 35 35"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"8%",marginTop:"10%"}}
                        >
                        <Rect x={0.5} y={0.5} width={34} height={34} rx={17} stroke="#000" />
                    </Svg>
                    <Svg
                        width={22}
                        height={21}
                        viewBox="0 0 22 21"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{position:"absolute",left:"9.3%",top:"63%"}}
                        >
                        <Path
                            d="M14.123 5.25l-5.25 5.25 5.25 5.25"
                            stroke="#000"
                            strokeWidth={2}
                        />
                    </Svg>
                </View>

                <Text style={{color:"#263238",fontFamily:"Poppins",fontSize:18,fontStyle:"normal",fontWeight:700,lineHeight:34,letterSpacing:0.18,marginLeft:"31%",marginTop:"-8%"}}>Help Me to Arrange...</Text>

                <Text style={{color:"#E91B1B",fontFamily:"Poppins",fontSize:16,fontStyle:"normal",fontWeight:700,lineHeight:34,letterSpacing:0.16,marginLeft:"29%",marginTop:"4%"}}>5 students are interested</Text>

                <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), width: 342,height: 261,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop: '5%'}}>

                    <Svg
                        width={67}
                        height={68}
                        viewBox="0 0 68 68"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"-67%",marginTop:"3%"}}
                        >
                        <Ellipse
                            cx={34}
                            cy={34}
                            rx={33.5}
                            ry={34}
                            fill="url(#paint0_linear_379_1906)"
                        />
                        <Defs>
                            <LinearGradient
                            id="paint0_linear_379_1906"
                            x1={0.5}
                            y1={16.7836}
                            x2={67.5185}
                            y2={18.1927}
                            gradientUnits="userSpaceOnUse"
                            >
                            <Stop stopColor="#F26647" />
                            <Stop offset={1} stopColor="#E91B1B" />
                            </LinearGradient>
                        </Defs>
                    </Svg>

                    <Text style={{color:"#000",fontFamily:"Poppins",fontSize:17,fontStyle:"normal",fontWeight:700,lineHeight:24,letterSpacing:-0.102,marginLeft:"-20%",marginTop:"-13%"}}>Edria H.</Text>

                    <View>
                        <Svg
                            width={70}
                            height={70}
                            viewBox="0 0 70 70"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"70%",marginTop:"-12.5%"}}
                            >
                            <G filter="url(#filter0_d_379_1917)">
                                <Circle cx={33} cy={33} r={21} fill="#fff" />
                                <Circle cx={33} cy={33} r={20.5} stroke="#000" strokeOpacity={0.26} />
                            </G>
                            <Defs></Defs>
                        </Svg>

                        <Svg
                            width={24}
                            height={23}
                            viewBox="0 0 24 23"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"76.25%",marginTop:"-14.25%"}}
                            >
                            <Path
                                d="M8 8.625h8m-8 3.833h6m4-8.625c.796 0 1.559.303 2.121.842.563.54.879 1.27.879 2.033v7.667c0 .762-.316 1.494-.879 2.033A3.068 3.068 0 0118 17.25h-5l-5 2.875V17.25H6a3.068 3.068 0 01-2.121-.842A2.816 2.816 0 013 14.375V6.708c0-.762.316-1.493.879-2.033A3.067 3.067 0 016 3.833h12z"
                                stroke="#000"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </Svg>
                    </View>
                    
                    <Text style={{color:"#000",fontFamily:"Poppins",fontSize:14,fontStyle:"normal",fontWeight:700,lineHeight:24,letterSpacing:-0.084,marginLeft:"-66%",marginTop:"10%"}}>About me</Text>

                    <View style={{width:301,height:92,marginTop:"1.5%",marginLeft:"5%"}}>
                        <Text style={{color:"#000",fontFamily:"Poppins",fontSize:12,fontStyle:"normal",fontWeight:400,lineHeight:24,letterSpacing:-0.072}}>Lorem ipsum dolor sit amet consectetur. Rhoncus ut justo vel pretium dui mattis. Fermentum donec turpis eu eu consectetur gravida sapien mollis.</Text>
                    </View>

                    <View style={{width:342,height:50,borderRadius:(0,0,10,10),backgroundColor:"rgba(237.5, 64.5, 49, 1)",marginTop:"-1%"}}>
                        <Text style={{color:"#FFF",fontFamily:"Poppins",fontSize:17,fontStyle:"normal",fontWeight:700,lineHeight:34,letterSpacing:0.17,marginTop:"2.25%",marginLeft:"38.5%"}}>Hire Now</Text>
                    </View>

                </View>

                <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), width: 342,height: 261,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop: '5%'}}>

                    <Svg
                        width={67}
                        height={68}
                        viewBox="0 0 68 68"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"-67%",marginTop:"3%"}}
                        >
                        <Ellipse
                            cx={34}
                            cy={34}
                            rx={33.5}
                            ry={34}
                            fill="url(#paint0_linear_379_1906)"
                        />
                        <Defs>
                            <LinearGradient
                            id="paint0_linear_379_1906"
                            x1={0.5}
                            y1={16.7836}
                            x2={67.5185}
                            y2={18.1927}
                            gradientUnits="userSpaceOnUse"
                            >
                            <Stop stopColor="#F26647" />
                            <Stop offset={1} stopColor="#E91B1B" />
                            </LinearGradient>
                        </Defs>
                    </Svg>

                    <Text style={{color:"#000",fontFamily:"Poppins",fontSize:17,fontStyle:"normal",fontWeight:700,lineHeight:24,letterSpacing:-0.102,marginLeft:"-20%",marginTop:"-13%"}}>James S.</Text>

                    <View>
                        <Svg
                            width={70}
                            height={70}
                            viewBox="0 0 70 70"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"70%",marginTop:"-12.5%"}}
                            >
                            <G filter="url(#filter0_d_379_1917)">
                                <Circle cx={33} cy={33} r={21} fill="#fff" />
                                <Circle cx={33} cy={33} r={20.5} stroke="#000" strokeOpacity={0.26} />
                            </G>
                            <Defs></Defs>
                        </Svg>

                        <Svg
                            width={24}
                            height={23}
                            viewBox="0 0 24 23"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"76.25%",marginTop:"-14.25%"}}
                            >
                            <Path
                                d="M8 8.625h8m-8 3.833h6m4-8.625c.796 0 1.559.303 2.121.842.563.54.879 1.27.879 2.033v7.667c0 .762-.316 1.494-.879 2.033A3.068 3.068 0 0118 17.25h-5l-5 2.875V17.25H6a3.068 3.068 0 01-2.121-.842A2.816 2.816 0 013 14.375V6.708c0-.762.316-1.493.879-2.033A3.067 3.067 0 016 3.833h12z"
                                stroke="#000"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </Svg>
                    </View>
                    
                    <Text style={{color:"#000",fontFamily:"Poppins",fontSize:14,fontStyle:"normal",fontWeight:700,lineHeight:24,letterSpacing:-0.084,marginLeft:"-66%",marginTop:"10%"}}>About me</Text>

                    <View style={{width:301,height:92,marginTop:"1.5%",marginLeft:"5%"}}>
                        <Text style={{color:"#000",fontFamily:"Poppins",fontSize:12,fontStyle:"normal",fontWeight:400,lineHeight:24,letterSpacing:-0.072}}>Lorem ipsum dolor sit amet consectetur. Rhoncus ut justo vel pretium dui mattis. Fermentum donec turpis eu eu consectetur gravida sapien mollis.</Text>
                    </View>

                    <View style={{width:342,height:50,borderRadius:(0,0,10,10),backgroundColor:"rgba(237.5, 64.5, 49, 1)",marginTop:"-1%"}}>
                        <Text style={{color:"#FFF",fontFamily:"Poppins",fontSize:17,fontStyle:"normal",fontWeight:700,lineHeight:34,letterSpacing:0.17,marginTop:"2.25%",marginLeft:"38.5%"}}>Hire Now</Text>
                    </View>

                </View>


            </ScrollView>

        </SafeAreaView>
    )
    
}