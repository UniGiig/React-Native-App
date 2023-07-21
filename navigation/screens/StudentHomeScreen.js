// import { Text, TextInput, View, StyleSheet, Pressable, Image, SafeAreaView, ScrollView, Platform } from "react-native";
// import React, { Component, useState } from 'react';
// import * as Font from 'expo-font';
// import Svg, { Path, G, Rect, Circle, Defs, Pattern, Use, Ellipse, LinearGradient, Stop } from "react-native-svg"
// import * as Location from 'expo-location';

// export default function HomeScreen(navigation) {
//     const [coordinates, setCoordinates] = useState(null);

//     React.useEffect(() => {
//         const loadDependencies = async () => {
         
//             setCoordinates(true);
//             // let { status } = await Location.requestForegroundPermissionsAsync();
//             // if (status == "granted") {
//             //     setCoordinates(await Location.getCurrentPositionAsync({}));
//             // }
//         };
//         loadDependencies();
//     }, []);

//     // if (!coordinates) {
//     //     return null;
//     // }

//     async function massageOnPress(e) {
//         console.log(coordinates);

//     }

//     async function lawnCareOnPress(e){
//         console.log(coordinates)
//     }

//     return (
     
//         <SafeAreaView>
//             <ScrollView>
//                 <Svg
//                     width={24}
//                     height={24}
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     xmlns="http://www.w3.org/2000/svg"
//                     style={{ marginLeft: "4%", marginTop: "14%" }}
//                 >
//                     <Path d="M3 4h18v2H3V4zm0 7h12v2H3v-2zm0 7h18v2H3v-2z" fill="#000" />
//                     </Svg>

//                 <Svg
//                     width={24}
//                     height={24}
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     xmlns="http://www.w3.org/2000/svg"
//                     style={{ marginLeft: "13%", marginTop: "-6%" }}
//                     >
//                     <G fill="#000" fillOpacity={0.73}>
//                         <Path d="M12 20.25c-4.55 0-8.25-3.7-8.25-8.25S7.45 3.75 12 3.75s8.25 3.7 8.25 8.25-3.7 8.25-8.25 8.25zm0-15c-3.72 0-6.75 3.03-6.75 6.75s3.03 6.75 6.75 6.75 6.75-3.03 6.75-6.75S15.72 5.25 12 5.25z" />
//                         <Path d="M12 15.75c-2.07 0-3.75-1.68-3.75-3.75 0-2.07 1.68-3.75 3.75-3.75 2.07 0 3.75 1.68 3.75 3.75 0 2.07-1.68 3.75-3.75 3.75zm0-6c-1.24 0-2.25 1.01-2.25 2.25s1.01 2.25 2.25 2.25 2.25-1.01 2.25-2.25S13.24 9.75 12 9.75zM12 4.75c-.41 0-.75-.34-.75-.75V2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM4 12.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75zM12 22.75c-.41 0-.75-.34-.75-.75v-2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM22 12.75h-2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75z" />
//                     </G>
//                 </Svg>

//                 {/* <Image source={require("../assets/ellipse-11043.png")} style={{width: 41, height: 41, borderRadius:41, marginTop:"-8%", marginLeft:"85%"}}></Image> */}
                
//                 <Text
//                     style={{
//                         color: 'rgba(0,0,0,0.71)',
//                         fontSize: 15,
//                         fontStyle: "normal",
//                         fontWeight: 600,
//                         marginTop: "-7.5%",
//                         marginLeft: "20%"
//                     }}
//                 >124 Street, USA</Text>

//                 <View>
//                     <TextInput
//                         style={{
//                             paddingLeft: 20,
//                             display: "flex",
//                             width: 288,
//                             fontSize: 13,
//                             fontStyle: "normal",
//                             fontWeight: "400",
//                             letterSpacing: -0.08,
//                             marginTop: "10%",
//                             marginLeft: "10%",
//                             borderWidth: 1,
//                             borderColor: "black",
//                             borderRadius: 12,
//                             padding: 5,
//                             width: 342,
//                             height: 59,
//                             marginLeft: "6.5%",
                            
//                         }} placeholder="Search Services" />
//                     <View style={{width: 48, height: 46, borderRadius:8, backgroundColor: "rgba(0, 0, 0, 0.83)", position: "absolute", right: "12%",top:"47.5%"}}>
//                         <Svg
//                             width={25}
//                             height={25}
//                             viewBox="0 0 25 25"
//                             fill="none"
//                             xmlns="http://www.w3.org/2000/svg"
//                             style={{right:"-25%",top:"21%"}}
//                         >
//                             <G fillRule="evenodd" clipRule="evenodd" fill="#fff">
//                             <Path d="M10.417 4.167a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5zm-8.334 6.25a8.333 8.333 0 1116.667 0 8.333 8.333 0 01-16.667 0z" />
//                             <Path d="M14.063 10.417a3.646 3.646 0 00-3.646-3.646V4.688a5.73 5.73 0 015.729 5.729h-2.084zM16.362 14.888l6.25 6.25-1.474 1.474-6.25-6.25 1.474-1.474z" />
//                             </G>
//                         </Svg>
//                     </View>
//                 </View>

                

//                 <Pressable onPress={massageOnPress}>
//                     <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), flexDirection: "row", borderRadius: 9, borderWidth: 2, borderStyle: "solid", borderColor: "#EC3229", backgroundColor: "#FFF", width: 125, height: 53, justifyContent: "center", alignItems: "center", marginTop: "5%", marginLeft: "6.5%"}}>
//                         {/* <Image source={require("../assets/004-massage.png")} style={{width: 28, height: 28}}></Image> */}
//                         <Text style={{color: "#000", textAlign: "center", fontSize: 14, fontWeight: 500, marginLeft: 5}}>Massage</Text>
//                     </View>
//                 </Pressable>

//                 <Pressable onPress={lawnCareOnPress}>
//                     <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), flexDirection: "row", borderRadius: 9, borderWidth: 2, borderStyle: "solid", borderColor: "rgb(211,211,211)", backgroundColor: "#FFF", width: 125, height: 53, justifyContent: "center", alignItems: "center", marginTop: "-12.7%", marginLeft: "45%"}}>
//                         {/* <Image source={require("../assets/006-orchard.png")} style={{width: 28, height: 28}}></Image> */}
//                         <Text style={{color: "#000", textAlign: "center", fontSize: 14, fontWeight: 500, marginLeft: 5}}>Lawn Care</Text>
//                     </View>
//                 </Pressable>

//                 <Text
//                     style={{
//                         color: 'rgba(0,0,0,0.71)',
//                         fontSize: 16,
//                         fontStyle: "normal",
//                         fontWeight: 600,
//                         lineHeight: 34,
//                         letterSpacing: 0.16,
//                         marginTop: "4%",
//                         marginLeft: "7%"
//                     }}
//                 >Jobs You May Like</Text>

//                 <Text
//                     style={{
//                         textAlign: "center",
//                         color: 'white',
//                         fontSize: 13,
//                         fontStyle: "normal",
//                         fontWeight: 600,
//                         lineHeight: 34,
//                         letterSpacing: 0.13,
//                         marginTop: "4%",
//                         marginLeft: "6.5%",
//                         borderWidth: 1,
//                         borderRadius: 12,
//                         padding: 5,
//                         width: 166,
//                         height: 48,
//                         borderColor: 'rgba(273.5,64.5,49,1)',
//                         backgroundColor: 'rgba(273.5, 64.5, 49, 1)',
//                         ...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}})
//                     }}
//                 >Most Recent</Text>

//                 <Text
//                     style={{
//                         textAlign: "center",
//                         color: 'rgba(0, 0, 0, 1)',
//                         fontSize: 13,
//                         fontStyle: "normal",
//                         fontWeight: 600,
//                         lineHeight: 34,
//                         letterSpacing: 0.13,
//                         marginTop: "-11.56%",
//                         marginLeft: "52.5%",
//                         borderWidth: 1,
//                         borderRadius: 12,
//                         padding: 5,
//                         width: 166,
//                         height: 48,
//                         borderColor: 'black'
//                     }}
//                 >Best Matches</Text>

//                 <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), width: 342,height: 195,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop: '5%'}}>
//                     <Text style={{width:202,color:"#000",fontSize: 15,fontStyle: "normal",fontWeight: 700,lineHeight: 24,letterSpacing: -0.09,marginLeft:"-30%",marginTop:"0%"}}>Help me to arrange party for my friend’s birthday.</Text>       
//                     <Svg
//                         width={67}
//                         height={67}
//                         viewBox="0 0 67 67"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginTop:"-17%",marginLeft:"52%"}}
//                         >
//                         <G filter="url(#filter0_d_63_446)">
//                             <Circle cx={31.5} cy={31.5} r={19.5} fill="#fff" />
//                             <Circle cx={31.5} cy={31.5} r={19} stroke="#000" strokeOpacity={0.26} />
//                         </G>
//                         <Defs></Defs>
//                     </Svg>
//                     <Svg
//                         width={22}
//                         height={22}
//                         viewBox="0 0 22 22"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginTop:"-13.75%",marginLeft:"51%"}}
//                         >
//                         <Path
//                             d="M7.333 8.25h7.334m-7.334 3.667h5.5m3.667-8.25a2.75 2.75 0 012.75 2.75v7.333a2.75 2.75 0 01-2.75 2.75h-4.583l-4.584 2.75V16.5H5.5a2.75 2.75 0 01-2.75-2.75V6.417a2.75 2.75 0 012.75-2.75h11z"
//                             stroke="#000"
//                             strokeWidth={2}
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                         />
//                     </Svg>
//                     <Pressable>
//                     <Svg
//                         width={39}
//                         height={39}
//                         viewBox="0 0 39 39"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginTop:"-8.5%",marginLeft:"78%"}}
//                         onPress  ={() => {navigation.navigate('SetupScreen')}}                        >
//                         <Circle cx={19.5} cy={19.5} r={19.5} fill="url(#paint0_linear_63_445)" />
//                         <Defs>
//                             <LinearGradient
//                             id="paint0_linear_63_445"
//                             x1={9.45451e-8}
//                             y1={9.62588}
//                             x2={39.0103}
//                             y2={10.4583}
//                             gradientUnits="userSpaceOnUse"
//                             >
//                             <Stop stopColor="#F26647" />
//                             <Stop offset={1} stopColor="#E91B1B" />
//                             </LinearGradient>
//                         </Defs>
//                     </Svg>
//                     <Svg
//                         width={19}
//                         height={20}
//                         viewBox="0 0 19 20"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginTop:"-8.75%",marginLeft:"78%"}}
//                         >
//                         <G clipPath="url(#clip0_195_1168)">
//                             <Path
//                             d="M14.986 7.125a1.558 1.558 0 00-.747.002 1.83 1.83 0 00-.477-1 1.682 1.682 0 00-1.197-.5l-.063.002h-.008c-.262 0-.51.052-.738.147a1.424 1.424 0 00-.344-.551 1.726 1.726 0 00-1.324-.474h.006a2.968 2.968 0 10-4.164.577l.008 3.164a2.605 2.605 0 00-1.701.69c-.675.735-.675 1.875-.675 3.3v.855a4.295 4.295 0 001.665 3.282l.425.423c1.473 1.508 2.827 1.96 5.962 1.96 3.42 0 5.011-1.913 5.011-6.01v-2.98c0-.915-.261-2.519-1.639-2.887zm.451 2.79v3.076c0 4.002-1.531 4.822-3.823 4.822-3.088 0-4.038-.464-5.107-1.58l-.427-.44a3.15 3.15 0 01-1.33-2.451v-.873a3.974 3.974 0 01.354-2.482c.22-.157.512-.27.829-.285l.003.831v-.261l-.403 1.781a.221.221 0 00.403.18l1.188-1.439a.254.254 0 000-.108v-6.66l-.001-.047c0-.304.098-.584.264-.812a.606.606 0 01.474-.186c.25 0 .45.202.45.45V8.04a.594.594 0 001.188 0V6.472a.558.558 0 01.596-.535.499.499 0 01.592.49v1.612a.594.594 0 001.187 0v-.76a.534.534 0 01.596-.45.512.512 0 01.401.13c.12.154.19.35.19.563v.992a.594.594 0 00.599.587.606.606 0 00.589-.463.61.61 0 01.19-.324.32.32 0 01.265 0 1.64 1.64 0 01.733 1.574l.002-.008-.002.036z"
//                             fill="#fff"
//                             />
//                         </G>
//                     </Svg>
//                     </Pressable>

//                     <Text 
//                         style={{
                      
//                             fontSize:16,
//                             fontStyle:"normal",
//                             fontWeight:700,
//                             lineHeight:34,
//                             letterSpacing:0.16,
//                             marginLeft:"-75%",
//                             marginTop:"6%",
//                             color:"rgba(237.5, 64.5, 49, 1)"}}
//                         >$45/hr</Text>

//                     <Text
//                         style={{
//                             color:"#263238",
                     
//                             fontSize:15,
//                             fontStyle:"normal",
//                             fontWeight:400,
//                             lineHeight:34,
//                             letterSpacing:0.15,
//                             marginLeft:"-33%",
//                             marginTop:"-10%"
//                         }}
//                     >   |    03 Hours</Text>
                    
//                     <Svg
//                             width={17}
//                             height={17}
//                             viewBox="0 0 17 17"
//                             fill="none"
//                             xmlns="http://www.w3.org/2000/svg"
//                             style={{marginLeft:"-84%",marginTop:"4.5%"}}
//                         >
//                         <Path
//                             d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
//                             fill="#000"
//                             />
//                     </Svg>
//                     <Text 
//                         style={{
//                             color:"#263238",
                          
//                             fontSize:13,
//                             fontStyle:"normal",
//                             fontWeight:400,
//                             lineHeight:34,
//                             letterSpacing:0.13,
//                             marginLeft:"-32.5%",
//                             marginTop:"-7.5%"}}
//                             >Thursday June 19,2023</Text>
                        
//                     <Svg
//                         width={19}
//                         height={19}
//                         viewBox="0 0 19 19"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginTop:"-7.5%",marginLeft:"26.25%"}}
//                         >
//                         <Path
//                             d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
//                             fill="#000"
//                         />
//                     </Svg>

//                     <Text 
//                         style={{
//                             color:"#263238",
                        
//                             fontSize:13,
//                             fontStyle:"normal",
//                             fontWeight:400,
//                             lineHeight:34,
//                             letterSpacing:0.13,
//                             marginLeft:"62%",
//                             marginTop:"-7.9%"}}
//                             >09:00 AM PDT</Text>
                    
//                     <Svg
//                         width={19}
//                         height={19}
//                         viewBox="0 0 19 19"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginLeft:"-85%",marginTop:"4.5%"}}
//                         >
//                         <Path
//                             fillRule="evenodd"
//                             clipRule="evenodd"
//                             d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
//                             fill="#000"
//                         />
//                     </Svg>
//                     <Text style={{color:"#263238",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"-34%",marginTop:"-8%"}}>45 street XYZ, London</Text>
                    
//                     <Text style={{color:"#263238",fontSize:10,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.1, marginLeft:"62%",marginTop:"-9.5%"}}>Posted 3 mins ago</Text>
//                 </View>

//                 <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), width: 342,height: 195,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop: '5%'}}>
//                     <Text style={{width:202,color:"#000",fontSize: 15,fontStyle: "normal",fontWeight: 700,lineHeight: 24,letterSpacing: -0.09,marginLeft:"-30%",marginTop:"0%"}}>Help me to do a shopping for a birthday birthday.</Text>       
//                     <Svg
//                         width={67}
//                         height={67}
//                         viewBox="0 0 67 67"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginTop:"-17%",marginLeft:"52%"}}
//                         >
//                         <G filter="url(#filter0_d_63_446)">
//                             <Circle cx={31.5} cy={31.5} r={19.5} fill="#fff" />
//                             <Circle cx={31.5} cy={31.5} r={19} stroke="#000" strokeOpacity={0.26} />
//                         </G>
//                         <Defs></Defs>
//                     </Svg>
//                     <Svg
//                         width={22}
//                         height={22}
//                         viewBox="0 0 22 22"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginTop:"-13.75%",marginLeft:"51%"}}
//                         >
//                         <Path
//                             d="M7.333 8.25h7.334m-7.334 3.667h5.5m3.667-8.25a2.75 2.75 0 012.75 2.75v7.333a2.75 2.75 0 01-2.75 2.75h-4.583l-4.584 2.75V16.5H5.5a2.75 2.75 0 01-2.75-2.75V6.417a2.75 2.75 0 012.75-2.75h11z"
//                             stroke="#000"
//                             strokeWidth={2}
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                         />
//                     </Svg>
//                     <Svg
//                         width={39}
//                         height={39}
//                         viewBox="0 0 39 39"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginTop:"-8.5%",marginLeft:"78%"}}
//                         >
//                         <Circle cx={19.5} cy={19.5} r={19.5} fill="url(#paint0_linear_63_445)" />
//                         <Defs>
//                             <LinearGradient
//                             id="paint0_linear_63_445"
//                             x1={9.45451e-8}
//                             y1={9.62588}
//                             x2={39.0103}
//                             y2={10.4583}
//                             gradientUnits="userSpaceOnUse"
//                             >
//                             <Stop stopColor="#F26647" />
//                             <Stop offset={1} stopColor="#E91B1B" />
//                             </LinearGradient>
//                         </Defs>
//                     </Svg>
//                     <Svg
//                         width={19}
//                         height={20}
//                         viewBox="0 0 19 20"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginTop:"-8.75%",marginLeft:"78%"}}
//                         >
//                         <G clipPath="url(#clip0_195_1168)">
//                             <Path
//                             d="M14.986 7.125a1.558 1.558 0 00-.747.002 1.83 1.83 0 00-.477-1 1.682 1.682 0 00-1.197-.5l-.063.002h-.008c-.262 0-.51.052-.738.147a1.424 1.424 0 00-.344-.551 1.726 1.726 0 00-1.324-.474h.006a2.968 2.968 0 10-4.164.577l.008 3.164a2.605 2.605 0 00-1.701.69c-.675.735-.675 1.875-.675 3.3v.855a4.295 4.295 0 001.665 3.282l.425.423c1.473 1.508 2.827 1.96 5.962 1.96 3.42 0 5.011-1.913 5.011-6.01v-2.98c0-.915-.261-2.519-1.639-2.887zm.451 2.79v3.076c0 4.002-1.531 4.822-3.823 4.822-3.088 0-4.038-.464-5.107-1.58l-.427-.44a3.15 3.15 0 01-1.33-2.451v-.873a3.974 3.974 0 01.354-2.482c.22-.157.512-.27.829-.285l.003.831v-.261l-.403 1.781a.221.221 0 00.403.18l1.188-1.439a.254.254 0 000-.108v-6.66l-.001-.047c0-.304.098-.584.264-.812a.606.606 0 01.474-.186c.25 0 .45.202.45.45V8.04a.594.594 0 001.188 0V6.472a.558.558 0 01.596-.535.499.499 0 01.592.49v1.612a.594.594 0 001.187 0v-.76a.534.534 0 01.596-.45.512.512 0 01.401.13c.12.154.19.35.19.563v.992a.594.594 0 00.599.587.606.606 0 00.589-.463.61.61 0 01.19-.324.32.32 0 01.265 0 1.64 1.64 0 01.733 1.574l.002-.008-.002.036z"
//                             fill="#fff"
//                             />
//                         </G>
//                     </Svg>
//                     <Text 
//                         style={{
                    
//                             fontSize:16,
//                             fontStyle:"normal",
//                             fontWeight:700,
//                             lineHeight:34,
//                             letterSpacing:0.16,
//                             marginLeft:"-75%",
//                             marginTop:"6%",
//                             color:"rgba(237.5, 64.5, 49, 1)"}}
//                         >$20/hr</Text>

//                     <Text
//                         style={{
//                             color:"#263238",
                           
//                             fontSize:15,
//                             fontStyle:"normal",
//                             fontWeight:400,
//                             lineHeight:34,
//                             letterSpacing:0.15,
//                             marginLeft:"-33%",
//                             marginTop:"-10%"
//                         }}
//                     >   |    02 Hours</Text>
                    
//                     <Svg
//                             width={17}
//                             height={17}
//                             viewBox="0 0 17 17"
//                             fill="none"
//                             xmlns="http://www.w3.org/2000/svg"
//                             style={{marginLeft:"-84%",marginTop:"4.5%"}}
//                         >
//                         <Path
//                             d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
//                             fill="#000"
//                             />
//                     </Svg>
//                     <Text 
//                         style={{
//                             color:"#263238",
                         
//                             fontSize:13,
//                             fontStyle:"normal",
//                             fontWeight:400,
//                             lineHeight:34,
//                             letterSpacing:0.13,
//                             marginLeft:"-32.5%",
//                             marginTop:"-7.5%"}}
//                             >Thursday June 19,2023</Text>
                        
//                     <Svg
//                         width={19}
//                         height={19}
//                         viewBox="0 0 19 19"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginTop:"-7.5%",marginLeft:"26.25%"}}
//                         >
//                         <Path
//                             d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
//                             fill="#000"
//                         />
//                     </Svg>

//                     <Text 
//                         style={{
//                             color:"#263238",
//                             fontSize:13,
//                             fontStyle:"normal",
//                             fontWeight:400,
//                             lineHeight:34,
//                             letterSpacing:0.13,
//                             marginLeft:"62%",
//                             marginTop:"-7.9%"}}
//                             >11:00 AM PDT</Text>
                    
//                     <Svg
//                         width={19}
//                         height={19}
//                         viewBox="0 0 19 19"
//                         fill="none"
//                         xmlns="http://www.w3.org/2000/svg"
//                         style={{marginLeft:"-85%",marginTop:"4.5%"}}
//                         >
//                         <Path
//                             fillRule="evenodd"
//                             clipRule="evenodd"
//                             d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
//                             fill="#000"
//                         />
//                     </Svg>
//                     <Text style={{color:"#263238",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"-34%",marginTop:"-8%"}}>79 street XYZ, London</Text>
                    
//                     <Text style={{color:"#263238",fontSize:10,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.1, marginLeft:"62%",marginTop:"-9.5%"}}>Posted 19 mins ago</Text>
//                 </View>
            
//             </ScrollView>   

//         </SafeAreaView>
//     )
// }

import { Text, TextInput, View, StyleSheet, Pressable, Image, SafeAreaView, ScrollView, Platform } from "react-native";
import React, { Component, useState } from 'react';
import * as Font from 'expo-font';
import Svg, { Path, G, Rect, Circle, Defs, Pattern, Use, Ellipse, LinearGradient, Stop } from "react-native-svg"
import * as Location from 'expo-location';
import Job from "./NewJob";

export default function HomeScreen({navigation}) {
    const [coordinates, setCoordinates] = useState(null);

    React.useEffect(() => {
        const loadDependencies = async () => {
        
            setCoordinates(true);
            // let { status } = await Location.requestForegroundPermissionsAsync();
            // if (status == "granted") {ocation.getCurrentPositionAsync({}));
            // }
        };
        loadDependencies();
    }, []);

    // if (!coordinates) {
    //     return null;
    // }

    async function massageOnPress(e) {
        console.log(coordinates);

    }

    async function lawnCareOnPress(e){
        console.log(coordinates);
        {() => {navigation.navigate('Hireme')}}

    }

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
                >
                    <Path d="M3 4h18v2H3V4zm0 7h12v2H3v-2zm0 7h18v2H3v-2z" fill="#000" />
                    </Svg>

                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft: "13%", marginTop: "-6%" }}
                    >
                    <G fill="#000" fillOpacity={0.73}>
                        <Path d="M12 20.25c-4.55 0-8.25-3.7-8.25-8.25S7.45 3.75 12 3.75s8.25 3.7 8.25 8.25-3.7 8.25-8.25 8.25zm0-15c-3.72 0-6.75 3.03-6.75 6.75s3.03 6.75 6.75 6.75 6.75-3.03 6.75-6.75S15.72 5.25 12 5.25z" />
                        <Path d="M12 15.75c-2.07 0-3.75-1.68-3.75-3.75 0-2.07 1.68-3.75 3.75-3.75 2.07 0 3.75 1.68 3.75 3.75 0 2.07-1.68 3.75-3.75 3.75zm0-6c-1.24 0-2.25 1.01-2.25 2.25s1.01 2.25 2.25 2.25 2.25-1.01 2.25-2.25S13.24 9.75 12 9.75zM12 4.75c-.41 0-.75-.34-.75-.75V2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM4 12.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75zM12 22.75c-.41 0-.75-.34-.75-.75v-2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM22 12.75h-2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75z" />
                    </G>
                </Svg>

                <Image source={require("../../illus.png")} style={{width: 41, height: 41, borderRadius:41, marginTop:"-8%", marginLeft:"85%"}}></Image>
                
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

                <View>
                    <TextInput
                        style={{
                            paddingLeft: 20,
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
                            marginLeft: "6.5%",
                            
                        }} placeholder="Search Services" />
                    <View style={{width: 48, height: 46, borderRadius:8, backgroundColor: "rgba(0, 0, 0, 0.83)", position: "absolute", right: "12%",top:"47.5%"}}>
                        <Svg
                            width={25}
                            height={25}
                            viewBox="0 0 25 25"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{right:"-25%",top:"21%"}}
                        >
                            <G fillRule="evenodd" clipRule="evenodd" fill="#fff">
                            <Path d="M10.417 4.167a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5zm-8.334 6.25a8.333 8.333 0 1116.667 0 8.333 8.333 0 01-16.667 0z" />
                            <Path d="M14.063 10.417a3.646 3.646 0 00-3.646-3.646V4.688a5.73 5.73 0 015.729 5.729h-2.084zM16.362 14.888l6.25 6.25-1.474 1.474-6.25-6.25 1.474-1.474z" />
                            </G>
                        </Svg>
                    </View>
                </View>

                

                <Pressable onPress={massageOnPress}>
                    <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), flexDirection: "row", borderRadius: 9, borderWidth: 2, borderStyle: "solid", borderColor: "#EC3229", backgroundColor: "#FFF", width: 125, height: 53, justifyContent: "center", alignItems: "center", marginTop: "5%", marginLeft: "6.5%"}}>
                        {/* <Image source={require("../assets/004-massage.png")} style={{width: 28, height: 28}}></Image> */}
                        <Text style={{color: "#000", textAlign: "center", fontSize: 14, fontWeight: 500, marginLeft: 5}}>Massage</Text>
                    </View>
                </Pressable>

                <Pressable onPress={lawnCareOnPress}>
                    <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), flexDirection: "row", borderRadius: 9, borderWidth: 2, borderStyle: "solid", borderColor: "rgb(211,211,211)", backgroundColor: "#FFF", width: 125, height: 53, justifyContent: "center", alignItems: "center", marginTop: "-12.7%", marginLeft: "45%"}}>
                        {/* <Image source={require("../assets/006-orchard.png")} style={{width: 28, height: 28}}></Image> */}
                        <Text style={{color: "#000", textAlign: "center", fontSize: 14, fontWeight: 500, marginLeft: 5}}>Lawn Care</Text>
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
                        marginTop: "4%",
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
                        marginTop: "4%",
                        marginLeft: "6.5%",
                        borderWidth: 1,
                        borderRadius: 12,
                        padding: 5,
                        width: 166,
                        height: 48,
                        borderColor: 'rgba(273.5,64.5,49,1)',
                        backgroundColor: 'rgba(273.5, 64.5, 49, 1)',
                        ...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}})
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

                <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), width: 342,height: 195,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop: '5%'}}>
                    <Text style={{width:202,color:"#000",fontSize: 15,fontStyle: "normal",fontWeight: 700,lineHeight: 24,letterSpacing: -0.09,marginLeft:"-30%",marginTop:"0%"}}>Help me to arrange party for my friend’s birthday.</Text>       
                    <Svg
                        width={67}
                        height={67}
                        viewBox="0 0 67 67"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"-17%",marginLeft:"52%"}}
                        >
                        <G filter="url(#filter0_d_63_446)">
                            <Circle cx={31.5} cy={31.5} r={19.5} fill="#fff" />
                            <Circle cx={31.5} cy={31.5} r={19} stroke="#000" strokeOpacity={0.26} />
                        </G>
                        <Defs></Defs>
                    </Svg>
                    <Svg
                        width={22}
                        height={22}
                        viewBox="0 0 22 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"-13.75%",marginLeft:"51%",alignItems:"center"}}
                        >
                        <Path
                            d="M7.333 8.25h7.334m-7.334 3.667h5.5m3.667-8.25a2.75 2.75 0 012.75 2.75v7.333a2.75 2.75 0 01-2.75 2.75h-4.583l-4.584 2.75V16.5H5.5a2.75 2.75 0 01-2.75-2.75V6.417a2.75 2.75 0 012.75-2.75h11z"
                            stroke="#000"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </Svg>
                    <Pressable onPress={()=>navigation.navigate('SetupScreen')}>  
                        {/* <Svg
                            width={39}
                            
                           
                            height={39}
                            viewBox="0 0 39 39"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginTop:"-8.5%",marginLeft:"78%"}}
                            >
                            
                            <Circle cx={19.5} cy={19.5} r={19.5} fill="url(#paint0_linear_63_445)" />
                            <Defs>
                                <LinearGradient
                                id="paint0_linear_63_445"
                                x1={9.45451e-8}
                                y1={9.62588}

                                x2={39.0103}
                                y2={10.4583}
                                gradientUnits="userSpaceOnUse"
                                >
                                <Stop stopColor="#F26647" />
                                <Stop offset={1} stopColor="#E91B1B" />
                                </LinearGradient>
                            </Defs>
                        </Svg> */}
                        <Svg
                width={39}
                height={39}
                viewBox="0 0 39 39"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginTop: "-8.5%", marginLeft: "78%" }}
            >
                <Circle cx={19.5} cy={19.5} r={19.5} fill="url(#paint0_linear_63_445)" />
                <Defs>
                    <LinearGradient
                        id="paint0_linear_63_445"
                        x1={9.45451e-8}
                        y1={9.62588}
                        x2={39.0103}
                        y2={10.4583}
                        gradientUnits="userSpaceOnUse"
                    >
                        <Stop stopColor="#F26647" />
                        <Stop offset={1} stopColor="#E91B1B" />
                    </LinearGradient>
                </Defs>
            </Svg>
              
                        <Svg
                            width={19}
                            height={20}
                            viewBox="0 0 19 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginTop:"-8.75%",marginLeft:"78%"}}
                            >
                            <G clipPath="url(#clip0_195_1168)">
                                <Path
                                d="M14.986 7.125a1.558 1.558 0 00-.747.002 1.83 1.83 0 00-.477-1 1.682 1.682 0 00-1.197-.5l-.063.002h-.008c-.262 0-.51.052-.738.147a1.424 1.424 0 00-.344-.551 1.726 1.726 0 00-1.324-.474h.006a2.968 2.968 0 10-4.164.577l.008 3.164a2.605 2.605 0 00-1.701.69c-.675.735-.675 1.875-.675 3.3v.855a4.295 4.295 0 001.665 3.282l.425.423c1.473 1.508 2.827 1.96 5.962 1.96 3.42 0 5.011-1.913 5.011-6.01v-2.98c0-.915-.261-2.519-1.639-2.887zm.451 2.79v3.076c0 4.002-1.531 4.822-3.823 4.822-3.088 0-4.038-.464-5.107-1.58l-.427-.44a3.15 3.15 0 01-1.33-2.451v-.873a3.974 3.974 0 01.354-2.482c.22-.157.512-.27.829-.285l.003.831v-.261l-.403 1.781a.221.221 0 00.403.18l1.188-1.439a.254.254 0 000-.108v-6.66l-.001-.047c0-.304.098-.584.264-.812a.606.606 0 01.474-.186c.25 0 .45.202.45.45V8.04a.594.594 0 001.188 0V6.472a.558.558 0 01.596-.535.499.499 0 01.592.49v1.612a.594.594 0 001.187 0v-.76a.534.534 0 01.596-.45.512.512 0 01.401.13c.12.154.19.35.19.563v.992a.594.594 0 00.599.587.606.606 0 00.589-.463.61.61 0 01.19-.324.32.32 0 01.265 0 1.64 1.64 0 01.733 1.574l.002-.008-.002.036z"
                                fill="#fff"
                                />
                            </G>
                        </Svg>
                    </Pressable>

                    <Text 
                        style={{
                            fontSize:16,
                            fontStyle:"normal",
                            fontWeight:700,
                            lineHeight:34,
                            letterSpacing:0.16,
                            marginLeft:"-75%",
                            marginTop:"6%",
                            color:"rgba(237.5, 64.5, 49, 1)"}}
                        >$45/hr</Text>

                    <Text
                        style={{
                            color:"#263238",
                            fontSize:15,
                            fontStyle:"normal",
                            fontWeight:400,
                            lineHeight:34,
                            letterSpacing:0.15,
                            marginLeft:"-33%",
                            marginTop:"-10%"
                        }}
                    >   |    03 Hours</Text>
                    
                    <Svg
                            width={17}
                            height={17}
                            viewBox="0 0 17 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"-84%",marginTop:"4.5%"}}
                        >
                        <Path
                            d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                            fill="#000"
                            />
                    </Svg>
                    <Text 
                        style={{
                            color:"#263238",
                            fontSize:13,
                            fontStyle:"normal",
                            fontWeight:400,
                            lineHeight:34,
                            letterSpacing:0.13,
                            marginLeft:"-32.5%",
                            marginTop:"-7.5%"}}
                            >Thursday December 19,2023</Text>
                        
                    <Svg
                        width={19}
                        height={19}
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"-7.5%",marginLeft:"26.25%"}}
                        >
                        <Path
                            d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
                            fill="#000"
                        />
                    </Svg>

                    <Text 
                        style={{
                            color:"#263238",
                            fontSize:13,
                            fontStyle:"normal",
                            fontWeight:400,
                            lineHeight:34,
                            letterSpacing:0.13,
                            marginLeft:"62%",
                            marginTop:"-7.9%"}}
                            >09:00 AM PDT</Text>
                    
                    <Svg
                        width={19}
                        height={19}
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"-85%",marginTop:"4.5%"}}
                        >
                        <Path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                            fill="#000"
                        />
                    </Svg>
                    <Text style={{color:"#263238",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"-34%",marginTop:"-8%"}}>45 street XYZ, London</Text>
                    
                    <Text style={{color:"#263238",fontSize:10,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.1, marginLeft:"62%",marginTop:"-9.5%"}}>Posted 3 mins ago</Text>
                </View>

                <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5}, android: {elevation: 5}}), width: 342,height: 195,borderRadius: 10,backgroundColor: "#FFF",justifyContent: 'center',alignItems: 'center',alignSelf: 'center',marginTop: '5%'}}>
                    <Text style={{width:202,color:"#000",fontSize: 15,fontStyle: "normal",fontWeight: 700,lineHeight: 24,letterSpacing: -0.09,marginLeft:"-30%",marginTop:"0%"}}>Help me to do a shopping for a birthday birthday.</Text>       
                    <Svg
                        width={67}
                        height={67}
                        viewBox="0 0 67 67"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"-17%",marginLeft:"52%"}}
                        >
                        <G filter="url(#filter0_d_63_446)">
                            <Circle cx={31.5} cy={31.5} r={19.5} fill="#fff" />
                            <Circle cx={31.5} cy={31.5} r={19} stroke="#000" strokeOpacity={0.26} />
                        </G>
                        <Defs></Defs>
                    </Svg>
                    <Svg
                        width={22}
                        height={22}
                        viewBox="0 0 22 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"-13.75%",marginLeft:"51%"}}
                        >
                        <Path
                            d="M7.333 8.25h7.334m-7.334 3.667h5.5m3.667-8.25a2.75 2.75 0 012.75 2.75v7.333a2.75 2.75 0 01-2.75 2.75h-4.583l-4.584 2.75V16.5H5.5a2.75 2.75 0 01-2.75-2.75V6.417a2.75 2.75 0 012.75-2.75h11z"
                            stroke="#000"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </Svg>
                    <Svg
                        width={39}
                        height={39}
                        viewBox="0 0 39 39"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"-8.5%",marginLeft:"78%"}}
                        >
                        <Circle cx={19.5} cy={19.5} r={19.5} fill="url(#paint0_linear_63_445)" />
                        <Defs>
                            <LinearGradient
                            id="paint0_linear_63_445"
                            x1={9.45451e-8}
                            y1={9.62588}
                            x2={39.0103}
                            y2={10.4583}
                            gradientUnits="userSpaceOnUse"
                            >
                            <Stop stopColor="#F26647" />
                            <Stop offset={1} stopColor="#E91B1B" />
                            </LinearGradient>
                        </Defs>
                    </Svg>
                    <Svg
                        width={19}
                        height={20}
                        viewBox="0 0 19 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"-8.75%",marginLeft:"78%"}}
                        >
                        <G clipPath="url(#clip0_195_1168)">
                            <Path
                            d="M14.986 7.125a1.558 1.558 0 00-.747.002 1.83 1.83 0 00-.477-1 1.682 1.682 0 00-1.197-.5l-.063.002h-.008c-.262 0-.51.052-.738.147a1.424 1.424 0 00-.344-.551 1.726 1.726 0 00-1.324-.474h.006a2.968 2.968 0 10-4.164.577l.008 3.164a2.605 2.605 0 00-1.701.69c-.675.735-.675 1.875-.675 3.3v.855a4.295 4.295 0 001.665 3.282l.425.423c1.473 1.508 2.827 1.96 5.962 1.96 3.42 0 5.011-1.913 5.011-6.01v-2.98c0-.915-.261-2.519-1.639-2.887zm.451 2.79v3.076c0 4.002-1.531 4.822-3.823 4.822-3.088 0-4.038-.464-5.107-1.58l-.427-.44a3.15 3.15 0 01-1.33-2.451v-.873a3.974 3.974 0 01.354-2.482c.22-.157.512-.27.829-.285l.003.831v-.261l-.403 1.781a.221.221 0 00.403.18l1.188-1.439a.254.254 0 000-.108v-6.66l-.001-.047c0-.304.098-.584.264-.812a.606.606 0 01.474-.186c.25 0 .45.202.45.45V8.04a.594.594 0 001.188 0V6.472a.558.558 0 01.596-.535.499.499 0 01.592.49v1.612a.594.594 0 001.187 0v-.76a.534.534 0 01.596-.45.512.512 0 01.401.13c.12.154.19.35.19.563v.992a.594.594 0 00.599.587.606.606 0 00.589-.463.61.61 0 01.19-.324.32.32 0 01.265 0 1.64 1.64 0 01.733 1.574l.002-.008-.002.036z"
                            fill="#fff"
                            />
                        </G>
                    </Svg>
                    <Text 
                        style={{
                            fontSize:16,
                            fontStyle:"normal",
                            fontWeight:700,
                            lineHeight:34,
                            letterSpacing:0.16,
                            marginLeft:"-75%",
                            marginTop:"6%",
                            color:"rgba(237.5, 64.5, 49, 1)"}}
                        >$20/hr</Text>

                    <Text
                        style={{
                            color:"#263238",
                            fontSize:15,
                            fontStyle:"normal",
                            fontWeight:400,
                            lineHeight:34,
                            letterSpacing:0.15,
                            marginLeft:"-33%",
                            marginTop:"-10%"
                        }}
                    >   |    02 Hours</Text>
                    
                    <Svg
                            width={17}
                            height={17}
                            viewBox="0 0 17 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"-84%",marginTop:"4.5%"}}
                        >
                        <Path
                            d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                            fill="#000"
                            />
                    </Svg>
                    <Text 
                        style={{
                            color:"#263238",
                            fontSize:13,
                            fontStyle:"normal",
                            fontWeight:400,
                            lineHeight:34,
                            letterSpacing:0.13,
                            marginLeft:"-32.5%",
                            marginTop:"-7.5%"}}
                            >Thursday June 19,2023</Text>
                        
                    <Svg
                        width={19}
                        height={19}
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"-7.5%",marginLeft:"26.25%"}}
                        >
                        <Path
                            d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
                            fill="#000"
                        />
                    </Svg>

                    <Text 
                        style={{
                            color:"#263238",
                            fontSize:13,
                            fontStyle:"normal",
                            fontWeight:400,
                            lineHeight:34,
                            letterSpacing:0.13,
                            marginLeft:"62%",
                            marginTop:"-7.9%"}}
                            >11:00 AM PDT</Text>
                    
                    <Svg
                        width={19}
                        height={19}
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"-85%",marginTop:"4.5%"}}
                        >
                        <Path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                            fill="#000"
                        />
                    </Svg>
                    <Text style={{color:"#263238",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"-34%",marginTop:"-8%"}}>79 street XYZ, London</Text>
                    
                    <Text style={{color:"#263238",fontSize:10,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.1, marginLeft:"62%",marginTop:"-9.5%"}}>Posted 19 mins ago</Text>
                </View>
                <Job />
            
            </ScrollView>   

        </SafeAreaView>
    )
}