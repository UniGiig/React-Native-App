
import { Text, TextInput, View, StyleSheet, Pressable, Image, SafeAreaView, ScrollView, FlatList} from "react-native";
import React, { Component, useState } from 'react';
import * as Font from 'expo-font';
import Svg, { Path, G, Rect, Circle, Defs, Pattern, Use, Ellipse, LinearGradient, Stop } from "react-native-svg"
import * as Location from 'expo-location';


export default function ProfileScreen({ navigation, route }) {

    // React.useEffect(() => {
    //     const loadDependencies = async () => {
    //         await Font.loadAsync({
    //             'Poppins': require('../assets/Poppins-Regular.ttf'),
    //             'Mazzard': require('../assets/MazzardM-Regular.otf'),
    //             'MazzardBold': require('../assets/MazzardH-SemiBold.otf')
    //         });
            
    //     };
    //     //loadDependencies();
    // }, []);

    const contents = [
        {
            description: "Need a birthday planner help",
            stars: "0.0",
            date: "|   19 June 2023",
            details: "Lorem ipsum dolor sit amet consectetur. Cim viverra turpis elementum curabitur cursus sed vitae sed viverra."
        },
        {
            description: "Need a shopping helper for me",
            stars: "0.0",
            date: "|   3 June 2023",
            details: "Lorem ipsum dolor sit amet consectetur. Cim viverra turpis elementum curabitur cursus sed vitae sed viverra."
        }
    ]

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

                <Text style={{flexDirection:"row", color:"rgba(0,0,0,0.75)",textAlign:"center",fontFamily:"Poppins",fontSize:21,fontStyle:"normal",fontWeight:700,lineHeight:31,marginTop:"-8%"}}>Profile</Text>
            
                <Image source={require("../../../assets/pfp6.png")} style={{width: 97, height: 97,borderRadius:97,alignSelf:"center",marginTop:"6%"}}></Image>

                <Text style={{color:"#000",fontFamily:"Poppins",fontSize:19,fontStyle:"normal",fontWeight:700,lineHeight:24,letterSpacing:-0.114,alignSelf:"center",marginTop:"4%"}}>Miekie K.</Text>
            
                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{marginLeft:"43%",marginTop:"2%"}}
                    >
                    <Path
                        d="M21.984 10.723l-4.228 3.69 1.267 5.494a1.5 1.5 0 01-2.235 1.626l-4.792-2.907-4.781 2.907a1.5 1.5 0 01-2.235-1.626l1.265-5.488-4.23-3.696a1.5 1.5 0 01.855-2.63l5.574-.483 2.176-5.19a1.496 1.496 0 012.76 0l2.182 5.19 5.573.483a1.5 1.5 0 01.854 2.63h-.005z"
                        fill="#E91B1B"
                    />
                </Svg>
            

                <Text style={{color:"#000",fontFamily:"Poppins",fontSize:19,fontStyle:"normal",fontWeight:700,lineHeight:24,letterSpacing:-0.114, marginTop:"-5.75%",marginLeft:"49.5%"}}>5.0</Text>

                <Text style={{color:"#000",fontFamily:"Poppins",fontSize:15,fontStyle:"normal",fontWeight:700,lineHeight:24,letterSpacing:-0.09,marginLeft:"10%",marginTop:"5%"}}>About Me</Text>

                <Text style={{width:319,height:189,color:"rgba(0,0,0,0.91)",fontFamily:"Poppins",fontSize:14,fontStyle:"normal",fontWeight:400,lineHeight:24,letterSpacing:-0.084,marginLeft:"10%",marginTop:"3%"}}>Lorem ipsum dolor sit amet consectetur. Cum viverra turpis elementum curabitur cursus sed vitae sed viverra. Molestie in viverra senectus sodales enim. Molestie est eu leo urna arcu gravida. Morbi adipiscing feugiat diam sed et adipiscing. Aenean nunc scelerisque tellus neque felis. Mattis suscipit habitant pellentesque mauris.</Text>
            
                <Text style={{color:"#000",fontFamily:"Poppins",fontSize:17,fontStyle:"normal",fontWeight:700,lineHeight:24,letterSpacing:-0.102,marginLeft:"10%",marginTop:"1%"}}>Reviews(2)</Text>
                
                <FlatList
                    data={contents}
                    renderItem={({item}) => {
                        return <Profile data={item} navigation={navigation}/>
                    }

                }
                //extraData={selectedFilter}
                />

            </ScrollView>

        </SafeAreaView>
    )
}
        

function Profile({data:contents, navigation}) {
    console.log(contents)
    return(
        <View style={{...Platform.select({ios: {shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 11}, android: {elevation: 11}}), width:335,height:151,borderRadius:7,backgroundColor:"#FFF",boxShadow:"rgba(0,0,0,0.12)",alignSelf:"center",marginTop:"5%"}}>

                    <Text style={{color:"#000",fontFamily:"Poppins",fontSize:16,fontStyle:"normal",fontWeight:700,lineHeight:24,letterSpacing:-0.096,marginLeft:"4%",marginTop:"4%"}}>{contents.description}</Text>

                    <View style={{ flexDirection: 'row'}}>
                        <Image
                            source={require('../../../assets/Vector.png')}
                            style={{ width: 15, height: 14, marginLeft: '4%', marginTop: '2%' }}
                        />
                        <Image
                            source={require('../../../assets/Vector.png')}
                            style={{ width: 15, height: 14, marginLeft: '2%', marginTop: '2%' }}
                        />
                        <Image
                            source={require('../../../assets/Vector.png')}
                            style={{ width: 15, height: 14, marginLeft: '2%', marginTop: '2%' }}
                        />
                        <Image
                            source={require('../../../assets/Vector.png')}
                            style={{ width: 15, height: 14, marginLeft: '2%', marginTop: '2%' }}
                        />
                        <Image
                            source={require('../../../assets/Vector.png')}
                            style={{ width: 15, height: 14, marginLeft: '2%', marginTop: '2%' }}
                        />
                    </View> 

                    <Text style={{color:"#000",fontFamily:"Poppins",fontSize:14,fontStyle:"normal",fontWeight:700,lineHeight:24,letterSpacing:-0.084,marginLeft:"37%",marginTop:"-5.75%"}}>{contents.stars}</Text>

                    <Text style={{color:"#000",fontFamily:"Poppins",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:24,letterSpacing:-0.078,marginTop:"-7%",marginLeft:"47%"}}>{contents.date}</Text>

                    <Text style={{width:319,height:72,color:"rgba(0,0,0,0.91)",fontFamily:"Poppins",fontSize:14,fontStyle:"normal",fontWeight:400,lineHeight:24,letterSpacing:-0.084,marginLeft:"4.5%",marginTop:"1%"}}>{contents.details}</Text>
                    
                </View>
    )
}