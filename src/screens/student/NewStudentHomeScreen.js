import { Text, TextInput, View, Pressable, Image, SafeAreaView, ScrollView, Platform, StyleSheet, FlatList } from "react-native";
import React, { useEffect, useState } from 'react';
import Svg, { Path, G, Rect, Circle, Defs, Pattern, Use, Ellipse, LinearGradient, Stop } from "react-native-svg"
import Job from "../../components/NewJob";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";

export default function HomeScreen({ navigation }) {
    const userDataSelector = createSelector([
        state => state.authtokenData,
        state => state.auth.status,
        state => state.auth.token
    ], (tokenData, status, token) => ({
        ...tokenData,
        status,
        token
    }))

    const [sortBestMatches, setSortBestMatches] = useState(false);
    const token = useSelector(state => state.auth.token)
    const userData = useSelector(userDataSelector);
    const [DATA, setData] = useState([])
    const [refreshing, setRefreshing] = useState(false)

    const loadData = async cb => {
        apis.getApiCall(endpoints.studentHomePageData, '', token, data => {
            console.log(data.data)
            const newData = data.data.map(item => {

                return {
                    ...item,
                    date: new Date(item.dateTime),
                    duration: "02 hours"
                }
            })
            setData(newData)
            cb()
        }, cb)
    }

    useEffect(() => {  
        loadData(()=>{})
    }, [token])

    return (
        <FlatList
            data={DATA}
            renderItem={({item}) => <Job data={item} userData={userData} navigation={navigation} />} 
            ListHeaderComponent={<Header sortBestMatches={sortBestMatches} setSortBestMatches={setSortBestMatches} />}
            onRefresh={()=>{
                setRefreshing(true)
                loadData(()=>setRefreshing(false))
            }}
            refreshing={refreshing}
        />
    )
}

export function Header({ sortBestMatches, setSortBestMatches }) {
    return (
        <>
        <View style={{flexDirection: 'row'}}>
                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        padding: "2%",
                        margin: "1%"
                    }}
                >
                    <Path d="M3 4h18v2H3V4zm0 7h12v2H3v-2zm0 7h18v2H3v-2z" fill="#000" />
                </Svg>

                <Svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        padding: "2%", 
                        margin: "1%"
                    }}
                >
                    <G fill="#000" fillOpacity={0.73}>
                        <Path d="M12 20.25c-4.55 0-8.25-3.7-8.25-8.25S7.45 3.75 12 3.75s8.25 3.7 8.25 8.25-3.7 8.25-8.25 8.25zm0-15c-3.72 0-6.75 3.03-6.75 6.75s3.03 6.75 6.75 6.75 6.75-3.03 6.75-6.75S15.72 5.25 12 5.25z" />
                        <Path d="M12 15.75c-2.07 0-3.75-1.68-3.75-3.75 0-2.07 1.68-3.75 3.75-3.75 2.07 0 3.75 1.68 3.75 3.75 0 2.07-1.68 3.75-3.75 3.75zm0-6c-1.24 0-2.25 1.01-2.25 2.25s1.01 2.25 2.25 2.25 2.25-1.01 2.25-2.25S13.24 9.75 12 9.75zM12 4.75c-.41 0-.75-.34-.75-.75V2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM4 12.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75zM12 22.75c-.41 0-.75-.34-.75-.75v-2c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75zM22 12.75h-2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h2c.41 0 .75.34.75.75s-.34.75-.75.75z" />
                    </G>
                </Svg>

                {/* <Image source={require("../assets/ellipse-11043.png")} style={{width: 41, height: 41, borderRadius:41, marginTop:"-8%", marginLeft:"85%"}}></Image> */}

                <Text
                    style={{
                        color: 'rgba(0,0,0,0.71)',
                        fontSize: 15,
                        fontStyle: "normal",
                        fontWeight: 600,
                        padding: "2%",
                        margin: "1%",
                        marginTop: 0,
                    }}
                >124 Street, USA</Text>
            </View>

            <View style={{flexDirection: "row", padding: "3%"}}>
                <TextInput
                    style={{
                        width: 288,
                        fontSize: 13,
                        fontStyle: "normal",
                        fontWeight: "400",
                        letterSpacing: -0.08,
                        borderWidth: 1,
                        borderColor: "black",
                        borderRadius: 12,
                        padding: 5,
                        width: 342,
                        height: 59,
                    }} placeholder="Search Services" />
                <View style={{ width: 48, height: 46, borderRadius: 8, backgroundColor: "rgba(0, 0, 0, 0.83)"}}>
                    <Svg
                        width={25}
                        height={25}
                        viewBox="0 0 25 25"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ right: "-25%", top: "21%" }}
                    >
                        <G fillRule="evenodd" clipRule="evenodd" fill="#fff">
                            <Path d="M10.417 4.167a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5zm-8.334 6.25a8.333 8.333 0 1116.667 0 8.333 8.333 0 01-16.667 0z" />
                            <Path d="M14.063 10.417a3.646 3.646 0 00-3.646-3.646V4.688a5.73 5.73 0 015.729 5.729h-2.084zM16.362 14.888l6.25 6.25-1.474 1.474-6.25-6.25 1.474-1.474z" />
                        </G>
                    </Svg>
                </View>
            </View>



            {/* <Pressable onPress={massageOnPress}>
                <View style={{ ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5 }, android: { elevation: 5 } }), flexDirection: "row", borderRadius: 9, borderWidth: 2, borderStyle: "solid", borderColor: "#EC3229", backgroundColor: "#FFF", width: 125, height: 53, justifyContent: "center", alignItems: "center", marginTop: "5%", marginLeft: "6.5%" }}>
                    {/* <Image source={require("../assets/004-massage.png")} style={{ width: 28, height: 28 }}></Image> */}
                    {/* <Text style={{ color: "#000", textAlign: "center", fontFamily: "Mazzard", fontSize: 14, fontWeight: 500, marginLeft: 5 }}>Massage</Text>
                </View>
            </Pressable>

            <Pressable onPress={lawnCareOnPress}>
                <View style={{ ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5 }, android: { elevation: 5 } }), flexDirection: "row", borderRadius: 9, borderWidth: 2, borderStyle: "solid", borderColor: "rgb(211,211,211)", backgroundColor: "#FFF", width: 125, height: 53, justifyContent: "center", alignItems: "center", marginTop: "-12.7%", marginLeft: "45%" }}>
                    {/* <Image source={require("../assets/006-orchard.png")} style={{width: 28, height: 28}}></Image> */}
                    {/* <Text style={{ color: "#000", textAlign: "center", fontFamily: "Mazzard", fontSize: 14, fontWeight: 500, marginLeft: 5 }}>Lawn Care</Text>
                </View>
            </Pressable> */}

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

            <View style={{flexDirection: "row", justifyContent: 'space-evenly'}}>
                <Text
                    style={[styles.baseSelector, sortBestMatches ? styles.inactiveSelector : styles.activeSelector]}
                    onPress={()=>setSortBestMatches(false)}
                >Most Recent</Text>

                <Text
                    style={[styles.baseSelector, sortBestMatches ? styles.activeSelector : styles.inactiveSelector]}
                    onPress={()=>setSortBestMatches(true)}
                >Best Matches</Text>
            </View>
            </>
    )
}

const styles = StyleSheet.create({
    inactiveSelector: {
        color: 'rgba(0, 0, 0, 1)',
        // marginTop: "-11.56%",
        // marginLeft: "52.5%",
        borderColor: 'black'
    },
    activeSelector: {
        color: 'white',
        // marginTop: "4%",
        // marginLeft: "6.5%",
        borderColor: 'rgba(273.5,64.5,49,1)',
        overflow: "hidden",
        backgroundColor: 'rgba(273.5, 64.5, 49, 1)',
        ...Platform.select({
            ios: {
                shadowColor: "#000", 
                shadowOffset: {
                    width: 0,
                    height: 0
                }, 
                shadowOpacity: 0.14,
                shadowRadius: 5
            },
            android: {
                elevation: 5
            }
        })
    },
    baseSelector: {
        borderWidth: 1,
        borderRadius: 12,
        fontSize: 13,
        fontStyle: "normal",
        height: 48,
        padding: 5,
        width: 166,
        letterSpacing: 0.13,
        textAlign: "center",
        lineHeight: 34,
        fontWeight: 600,
    }
})