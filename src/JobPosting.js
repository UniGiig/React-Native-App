import { Text, TextInput, View, StyleSheet, Pressable, Image, SafeAreaView, ScrollView} from "react-native";
import React, { Component, useState } from 'react';
import * as Font from 'expo-font';
import Svg, { Path, G, Rect, Circle, Defs, Pattern, Use, Ellipse, LinearGradient, Stop } from "react-native-svg"
import * as Location from 'expo-location';

export default function JobPosting() {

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

                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft: "4%", marginTop: "14%" }} 
                    //MarginTop: "8%" Looks Amazing on my Iphone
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

                <Svg
                    width={26}
                    height={23}
                    viewBox="0 0 26 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft:"74%", marginTop:"-5%"}}
                
                >
                    <Path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M1.05 10.063c0-5.029 4.464-9.105 9.97-9.105 5.508 0 9.972 4.076 9.972 9.104 0 2.17-.83 4.161-2.217 5.725l3.855 3.52a.9.9 0 010 1.355 1.122 1.122 0 01-1.484 0l-3.856-3.52c-1.712 1.266-3.894 2.025-6.27 2.025-5.506 0-9.97-4.076-9.97-9.105zm9.97-7.188c-4.347 0-7.871 3.218-7.871 7.188 0 3.969 3.524 7.187 7.872 7.187 4.347 0 7.872-3.218 7.872-7.188 0-3.969-3.525-7.187-7.872-7.187zm-3.71 3.32c.948-.866 2.262-1.403 3.71-1.403 1.45 0 2.763.537 3.712 1.403a.9.9 0 010 1.355 1.122 1.122 0 01-1.485 0 3.292 3.292 0 00-2.226-.842c-.87 0-1.656.321-2.227.842a1.122 1.122 0 01-1.484 0 .9.9 0 010-1.355z"
                        fill="#000"
                        fillOpacity={0.4}
                    />
                </Svg>

                <Svg
                    width={91}
                    height={1}
                    viewBox="0 0 91 1"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{marginTop:"10%", marginLeft:"10%"}}
                >
                    <Path stroke="#000" strokeOpacity={0.17} d="M0 0.5L91 0.5" />
                </Svg>

                <Text 
                    style={{
                        color: "#000", 
                        fontFamily: "Poppins", 
                        fontSize: 15, 
                        fontStyle: "normal", 
                        fontWeight: 700, 
                        lineHeight: 24,
                        letterSpacing: 0.09,
                        marginTop: "-3.25%",
                        marginLeft: "34%"}}>Your Job Postings</Text>

                <Svg
                    width={91}
                    height={1}
                    viewBox="0 0 91 1"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{marginTop:"-2.75%", marginLeft:"66.5%"}}
                >
                    <Path stroke="#000" strokeOpacity={0.17} d="M0 0.5L91 0.5" />
                </Svg>

                <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), width: 342,height: 202,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop: '5%'}}>
                    <Text style={{width:252,color:"#000",fontFamily: "Poppins",fontSize: 15,fontStyle: "normal",fontWeight: 700,lineHeight: 24,letterSpacing: -0.09,marginLeft:"-15%",marginTop:"4.5%"}}>Help me to arrange party for my friend’s birthday.</Text>       
                    <Svg
                        width={60}
                        height={60}
                        viewBox="0 0 60 60"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"78%",marginTop:"-18%"}}
                        >
                        <G filter="url(#filter0_d_379_1682)">
                            <Circle cx={28} cy={28} r={16} fill="#fff" />
                            <Circle cx={28} cy={28} r={15.5} stroke="#000" strokeOpacity={0.26} />
                        </G>
                        <Defs></Defs>
                    </Svg>
                    <Svg
                        width={16}
                        height={17}
                        viewBox="0 0 16 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"77%",marginTop:"-12%"}}
                        >
                        <G
                            stroke="#000"
                            strokeWidth={1.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <Path d="M8 3.453c.414 0 .75-.357.75-.797 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797zM8 9.297c.414 0 .75-.357.75-.797 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797zM8 15.14c.414 0 .75-.356.75-.796 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797z" />
                        </G>
                    </Svg>
                    <Svg
                        width={19}
                        height={19}
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"-84%",marginTop:"10%"}}
                        >
                        <Path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                            fill="#000"
                        />
                    </Svg>
                    <Text style={{color:"#263238",fontFamily:"Poppins",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"-33%",marginTop:"-8%"}}>45 street XYZ, London</Text>
                    <Svg
                        width={17}
                        height={17}
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"-84%",marginTop:"4%"}}
                    >
                    <Path
                        d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                        fill="#000"
                        />
                    </Svg>
                    <Text style={{color:"#263238",fontFamily:"Poppins",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"-41.5%",marginTop:"-7.5%"}}>Expires in 5 days</Text>
                    <Text style={{color:"#263238",fontFamily:"Poppins",fontSize:11,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.11, marginLeft:"57%",marginTop:"-9.5%"}}>Posted 12 hr ago</Text>
                    <View style={{width: 342,height: 50,borderRadius: (0,0,10,10),backgroundColor: "rgba(237.5,64.5,49,1)",marginTop: '4%'}}>
                        <Svg
                            width={31}
                            height={31}
                            viewBox="0 0 31 31"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"25%",marginTop:"2.5%"}}
                            >
                            <G clipPath="url(#clip0_390_1942)" fill="#fff">
                                <Path d="M10.333 13.898h-.749a7.467 7.467 0 00-5.537 2.17l-.206.241v7.13h3.513v-4.047l.474-.534.215-.25a9.471 9.471 0 014.056-2.462 5.674 5.674 0 01-1.766-2.248zM26.987 16.043a7.467 7.467 0 00-5.537-2.17c-.313 0-.627.018-.938.051a5.675 5.675 0 01-1.722 2.11 9.395 9.395 0 014.305 2.583l.215.241.465.534v4.056h3.393v-7.164l-.18-.241zM9.558 12.22h.267a5.554 5.554 0 012.678-5.417 3.522 3.522 0 10-2.945 5.45v-.034zM21.037 11.573c.01.198.01.397 0 .595.165.026.332.04.5.043h.163a3.521 3.521 0 10-3.212-5.322 5.623 5.623 0 012.549 4.684zM15.388 15.431a3.85 3.85 0 100-7.698 3.85 3.85 0 000 7.698z" />
                                <Path d="M15.595 17.48a8.345 8.345 0 00-6.123 2.325l-.215.242v5.45a1.352 1.352 0 001.378 1.327h9.894a1.353 1.353 0 001.378-1.327v-5.433l-.207-.259a8.249 8.249 0 00-6.105-2.325z" />
                            </G>
                        </Svg>
                        <Text style={{color:"#FFF",fontFamily:"Poppins",fontSize:15,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.15,marginLeft:"36%",marginTop:"-9.5%"}}>View Applicants (5)</Text>
                    </View>
                </View>

                <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), width: 342,height: 202,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop: '5%'}}>
                    <Text style={{width:252,color:"#000",fontFamily: "Poppins",fontSize: 15,fontStyle: "normal",fontWeight: 700,lineHeight: 24,letterSpacing: -0.09,marginLeft:"-15%",marginTop:"4.5%"}}>Help me to arrange party for my friend's birthday.</Text>       
                    <Svg
                        width={60}
                        height={60}
                        viewBox="0 0 60 60"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"78%",marginTop:"-18%"}}
                        >
                        <G filter="url(#filter0_d_379_1682)">
                            <Circle cx={28} cy={28} r={16} fill="#fff" />
                            <Circle cx={28} cy={28} r={15.5} stroke="#000" strokeOpacity={0.26} />
                        </G>
                        <Defs></Defs>
                    </Svg>
                    <Svg
                        width={16}
                        height={17}
                        viewBox="0 0 16 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"77%",marginTop:"-12%"}}
                        >
                        <G
                            stroke="#000"
                            strokeWidth={1.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <Path d="M8 3.453c.414 0 .75-.357.75-.797 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797zM8 9.297c.414 0 .75-.357.75-.797 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797zM8 15.14c.414 0 .75-.356.75-.796 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797z" />
                        </G>
                    </Svg>
                    <Svg
                        width={19}
                        height={19}
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"-84%",marginTop:"10%"}}
                        >
                        <Path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                            fill="#000"
                        />
                    </Svg>
                    <Text style={{color:"#263238",fontFamily:"Poppins",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"-33%",marginTop:"-8%"}}>79 street XYZ, London</Text>
                    <Svg
                        width={17}
                        height={17}
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"-84%",marginTop:"4%"}}
                    >
                    <Path
                        d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                        fill="#000"
                        />
                    </Svg>
                    <Text style={{color:"#263238",fontFamily:"Poppins",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"-41.5%",marginTop:"-7.5%"}}>Expires in 3 days</Text>
                    <Text style={{color:"#263238",fontFamily:"Poppins",fontSize:11,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.11, marginLeft:"57%",marginTop:"-9.5%"}}>Posted 1d ago</Text>
                    <View style={{width: 342,height: 50,borderRadius: (0,0,10,10),backgroundColor: "rgba(237.5,64.5,49,1)",marginTop: '4%'}}>
                        <Svg
                            width={31}
                            height={31}
                            viewBox="0 0 31 31"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"25%",marginTop:"2.5%"}}
                            >
                            <G clipPath="url(#clip0_390_1942)" fill="#fff">
                                <Path d="M10.333 13.898h-.749a7.467 7.467 0 00-5.537 2.17l-.206.241v7.13h3.513v-4.047l.474-.534.215-.25a9.471 9.471 0 014.056-2.462 5.674 5.674 0 01-1.766-2.248zM26.987 16.043a7.467 7.467 0 00-5.537-2.17c-.313 0-.627.018-.938.051a5.675 5.675 0 01-1.722 2.11 9.395 9.395 0 014.305 2.583l.215.241.465.534v4.056h3.393v-7.164l-.18-.241zM9.558 12.22h.267a5.554 5.554 0 012.678-5.417 3.522 3.522 0 10-2.945 5.45v-.034zM21.037 11.573c.01.198.01.397 0 .595.165.026.332.04.5.043h.163a3.521 3.521 0 10-3.212-5.322 5.623 5.623 0 012.549 4.684zM15.388 15.431a3.85 3.85 0 100-7.698 3.85 3.85 0 000 7.698z" />
                                <Path d="M15.595 17.48a8.345 8.345 0 00-6.123 2.325l-.215.242v5.45a1.352 1.352 0 001.378 1.327h9.894a1.353 1.353 0 001.378-1.327v-5.433l-.207-.259a8.249 8.249 0 00-6.105-2.325z" />
                            </G>
                        </Svg>
                        <Text style={{color:"#FFF",fontFamily:"Poppins",fontSize:15,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.15,marginLeft:"36%",marginTop:"-9.5%"}}>View Applicants (7)</Text>
                    </View>
                </View>

                <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), width: 342,height: 202,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop: '5%'}}>
                    <Text style={{width:252,color:"#000",fontFamily: "Poppins",fontSize: 15,fontStyle: "normal",fontWeight: 700,lineHeight: 24,letterSpacing: -0.09,marginLeft:"-15%",marginTop:"4.5%"}}>Help me to arrange party for my friend's birthday.</Text>       
                    <Svg
                        width={60}
                        height={60}
                        viewBox="0 0 60 60"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"78%",marginTop:"-18%"}}
                        >
                        <G filter="url(#filter0_d_379_1682)">
                            <Circle cx={28} cy={28} r={16} fill="#fff" />
                            <Circle cx={28} cy={28} r={15.5} stroke="#000" strokeOpacity={0.26} />
                        </G>
                        <Defs></Defs>
                    </Svg>
                    <Svg
                        width={16}
                        height={17}
                        viewBox="0 0 16 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"77%",marginTop:"-12%"}}
                        >
                        <G
                            stroke="#000"
                            strokeWidth={1.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <Path d="M8 3.453c.414 0 .75-.357.75-.797 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797zM8 9.297c.414 0 .75-.357.75-.797 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797zM8 15.14c.414 0 .75-.356.75-.796 0-.44-.336-.797-.75-.797s-.75.357-.75.797c0 .44.336.797.75.797z" />
                        </G>
                    </Svg>
                    <Svg
                        width={19}
                        height={19}
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"-84%",marginTop:"10%"}}
                        >
                        <Path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                            fill="#000"
                        />
                    </Svg>
                    <Text style={{color:"#263238",fontFamily:"Poppins",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"-33%",marginTop:"-8%"}}>89 street XYZ, London</Text>
                    <Svg
                        width={17}
                        height={17}
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"-84%",marginTop:"4%"}}
                    >
                    <Path
                        d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                        fill="#000"
                        />
                    </Svg>
                    <Text style={{color:"#263238",fontFamily:"Poppins",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"-41.5%",marginTop:"-7.5%"}}>Expires in 5 days</Text>
                    <Text style={{color:"#263238",fontFamily:"Poppins",fontSize:11,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.11, marginLeft:"57%",marginTop:"-9.5%"}}>Posted 12 hr ago</Text>
                    <View style={{width: 342,height: 50,borderRadius: (0,0,10,10),backgroundColor: "rgba(237.5,64.5,49,1)",marginTop: '4%'}}>
                        <Svg
                            width={31}
                            height={31}
                            viewBox="0 0 31 31"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"25%",marginTop:"2.5%"}}
                            >
                            <G clipPath="url(#clip0_390_1942)" fill="#fff">
                                <Path d="M10.333 13.898h-.749a7.467 7.467 0 00-5.537 2.17l-.206.241v7.13h3.513v-4.047l.474-.534.215-.25a9.471 9.471 0 014.056-2.462 5.674 5.674 0 01-1.766-2.248zM26.987 16.043a7.467 7.467 0 00-5.537-2.17c-.313 0-.627.018-.938.051a5.675 5.675 0 01-1.722 2.11 9.395 9.395 0 014.305 2.583l.215.241.465.534v4.056h3.393v-7.164l-.18-.241zM9.558 12.22h.267a5.554 5.554 0 012.678-5.417 3.522 3.522 0 10-2.945 5.45v-.034zM21.037 11.573c.01.198.01.397 0 .595.165.026.332.04.5.043h.163a3.521 3.521 0 10-3.212-5.322 5.623 5.623 0 012.549 4.684zM15.388 15.431a3.85 3.85 0 100-7.698 3.85 3.85 0 000 7.698z" />
                                <Path d="M15.595 17.48a8.345 8.345 0 00-6.123 2.325l-.215.242v5.45a1.352 1.352 0 001.378 1.327h9.894a1.353 1.353 0 001.378-1.327v-5.433l-.207-.259a8.249 8.249 0 00-6.105-2.325z" />
                            </G>
                        </Svg>
                        <Text style={{color:"#FFF",fontFamily:"Poppins",fontSize:15,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.15,marginLeft:"36%",marginTop:"-9.5%"}}>View Applicants (7)</Text>
                    </View>
                </View>

            </ScrollView>

        </SafeAreaView>
    )
    
}