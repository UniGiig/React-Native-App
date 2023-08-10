import { Text, View, FlatList, Image, StyleSheet, TouchableOpacity, Pressable } from "react-native";

import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useEffect, useCallback, useState } from "react";
import { setCategory } from "../../../redux/reducers/postScreenReducer";
import { useDispatch, useSelector } from "react-redux";
import { useMemo } from "react";
import { categories } from "../../../../staticData";
import apis from "../../../api_services/apis";
import { endpoints } from "../../../api_services/endpoints";
import { foundGig } from "../../../redux/reducers/authReducer";

export default function HomeScreen({ navigation }) {
    const [location, setLocation] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);
    const [refreshing, setRefreshing] = useState(false)
    const [data, setData] = useState(
        categories
    )
    const dispatch = useDispatch();
    const token = useSelector(state => state.auth.token);

    const [address, setAddress] = useState("fetching ...");
    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                setErrorMsg("Permission to access location was denied");
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);
            console.log("1");
            console.log(JSON.stringify(location))

            const newAddress = await apiData
            setAddress(newAddress)
            setErrorMsg(null)
            console.log("2");
            console.log(newAddress)
            console.log("3")
        })();
        checkForGigs()
    }, []);

    const apiData = useMemo(async () => {
        console.log("api");
        if (location) {
            const { coords } = location
            console.log(location);

            const response = await Location.reverseGeocodeAsync(coords)
            console.log(response);
            console.log('end api2')

            // console.log(response[0].)
            return response[0].name + ', ' + response[0].street + ', ' + response[0].city
        }
        console.log('end api')
        return null
    }, [location?.coords?.latitude, location?.coords?.longitude])

    function checkForGigs(cb= () => {}) {
        // const finish = cb || function () {}
        apis.getApiCall(endpoints.client.myGigs, '', token, data => {
            console.log(data.data);
            if (data.data.length > 0) {
                dispatch(foundGig())
            }
            cb()
        }, cb)
    }

    function selectTask(index) {
        const temp = data

        for (let i = 0; i < temp.length; i++) {
            if (i == index) {
                temp[i].isSelected = true
            } else {
                temp[i].isSelected = false
            }
        }
        setData([...temp])
    }

    const Footer = () => (
        <Pressable
            style={{
                paddingTop: 10,
                width: 300,
                height: 50,
                backgroundColor: 'red',
                //alignContent:"center",
                alignSelf: 'center',
                alignItems: 'center',
                borderRadius: 60,
            }}
            onPress={() => {
                let selectedCategory = ""
                data.forEach(element => {
                    if (element.isSelected) {
                        selectedCategory = element.title
                    }
                })
                dispatch(setCategory(selectedCategory))
                navigation.navigate('Post Screen')
            }}
        >
            <Text style={{ fontSize: 25, alignItems: "center" }} >Next</Text>
        </Pressable>
    )

    const renderItem = useCallback(({ item, index }) => {
        return <Pressable
            onPress={() => selectTask(index)}
            style={[styles.boxContainer, { backgroundColor: item.isSelected ? "#F26647" : "white" }, item.wide && {
                width: '92%'
            }]}
            // onPress={() => {
            //     setSelected(i => item.id);
            //     // setExtraData(existing => existing + 1)}
            // }
            // style={[styles.boxContainer, { backgroundColor: selected == item.id ? "#F26647" : "white" }]}
        >
            <Image resizeMode="contain" source={item.source} />
            {/* <Image resizeMode="contain" source={require(item.source)}  /> */}
            <Text style={styles.textStyle}>{item.title}</Text>
        </Pressable>
    }, [])


    return (
        <View style={{ flex: 1, paddingHorizontal: 10 }}>

            <MaterialIcons name="house" size={30} color="black" />

            <Text >You are in</Text>
            <View style={{ flexDirection: "row" }}>
                <Text style={{ fontWeight: "bold", paddingTop: 6, }}>
                    <Entypo name="location-pin" size={20} color="black" />
                    {errorMsg ?? address}
                </Text>
            </View>
            <Text style={{ fontSize: 30, fontWeight: "bold" }}>
                25 students are available nearby!
            </Text>

            <Text style={{ fontSize: 20 }}>Choose a category:</Text>

            <FlatList
                numColumns={2}
                data={data}
                style={{ flex: 1 }}
                contentContainerStyle={{ alignItems: 'center' }}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ListFooterComponent={<Footer />}
                refreshing={refreshing}
                onRefresh={() => {
                    setRefreshing(true)
                    checkForGigs(() => setRefreshing(false))
                }}
                // extraData={selected + extraData}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    boxContainer: {
        height: 100,
        width: "42%",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.44,
        shadowRadius: 10.32,

        elevation: 16,
        margin: "4%",
        backgroundColor: "#F26647",
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center'
    }, textStyle: {
        fontSize: 15, 
        color: "black"
    }
})