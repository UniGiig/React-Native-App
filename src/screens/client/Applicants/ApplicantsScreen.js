import { Text, View, FlatList, Pressable, } from "react-native";
import { useEffect, useState } from 'react';
import Svg, { Path, G, Rect, Circle, Defs, Ellipse, LinearGradient, Stop } from "react-native-svg"
import apis, { boringApiPostRequest } from "../../../api_services/apis";
import { endpoints } from "../../../api_services/endpoints";
import { useSelector } from "react-redux";
import { Image } from "react-native";
import constants from "../../../constants/constants";
import useSelect from "./seelctor";

export default function ApplicantsScreen({ navigation, route }) {
    const token = useSelector(state => state.auth.token);
    const gigId = route.params.gigId
const list = useSelect()
const [data, setData] = useState([]);
function  filterData(){
    
   const data= list.filter((item)=>item._id === gigId)
  setData([... data])
  console.log(JSON.stringify(data))

}
    useEffect(() => {

         filterData()
//         apis.getApiCall(endpoints.client.applicants, gigId, token, data => {
//             alert(JSON.stringify(data.data))
//             const modifiedData = data.data.map(item => {
//                 return {
//                     ...item,
//                     name: item.userId.firstName,
//                     aboutMe: item.userId.aboutYourSelf,
//                     profilePicture: item?.userId?.profilePicture ? {uri: item.userId.profilePicture} : constants.defaultProfilePic,
//                 }
//             })
// console.log(JSON.stringify(modifiedData))
//             setData(modifiedData)
//         }, e => {

//         })
    }, [gigId])



    return (
        <>
            <Text style={{ color: "#263238", fontFamily: "Poppins", fontSize: 18, fontStyle: "normal", fontWeight: 700, lineHeight: 34, letterSpacing: 0.18, alignSelf: 'center' }}>Help Me to Arrange...</Text>
            <Text style={{ color: "#E91B1B", fontFamily: "Poppins", fontSize: 16, fontStyle: "normal", fontWeight: 700, lineHeight: 34, letterSpacing: 0.16, alignSelf: 'center', marginTop: "4%" }}>{data.length} students are interested</Text>

            <FlatList
                renderItem={({ item }) => <Job item={item} navigation={navigation} token={token} />}
                data={data}
            />
        </>
    )

}

function Job({ item, navigation, token }) {
    const hireStudent = () => {
        navigation.navigate("Review Hire", {
            gigId: item.gigId,
            applicantId: item.userId.id,
            applicantInfo: {
                name: item.name,
                profilePic: item.profilePicture,
            }
        })
    }

    return (
        <View style={{ ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5 }, android: { elevation: 5 } }), width: '80%', borderRadius: 10, backgroundColor: "#FFF", justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginTop: '5%' }}>
            <View style={{flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center', alignSelf: 'flex-start', marginTop: '5%'}}>
                <Image 
                    style={{
                        alignSelf: "flex-start",
                        marginLeft: '8%',
                    }}
                    width={67}
                    height={68}
                    source={item.profilePicture}
                />

                <Text style={{ color: "#000", fontFamily: "Poppins", fontSize: 17, fontStyle: "normal", fontWeight: 700, lineHeight: 24, letterSpacing: -0.102, marginLeft: "8%"}}>{item.name}</Text>
            </View>
            <Pressable onPress={() => navigation.navigate("Inbox Stack", {
                screen: "Chat",
                params: {
                    gigId: item.gigId,
                    userId: item.userId,
                    userName: item.name
                },
                initial: false
            })}>
                <Svg
                    width={70}
                    height={70}
                    viewBox="0 0 70 70"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft: "70%", marginTop: "-12.5%" }}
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
                    style={{ marginLeft: "76.25%", marginTop: "-14.25%" }}
                >
                    <Path
                        d="M8 8.625h8m-8 3.833h6m4-8.625c.796 0 1.559.303 2.121.842.563.54.879 1.27.879 2.033v7.667c0 .762-.316 1.494-.879 2.033A3.068 3.068 0 0118 17.25h-5l-5 2.875V17.25H6a3.068 3.068 0 01-2.121-.842A2.816 2.816 0 013 14.375V6.708c0-.762.316-1.493.879-2.033A3.067 3.067 0 016 3.833h12z"
                        stroke="#000"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </Svg>
            </Pressable>

            <Text style={{ color: "#000", fontFamily: "Poppins", fontSize: 14, fontStyle: "normal", fontWeight: 700, lineHeight: 24, letterSpacing: -0.084, marginLeft: "-66%", marginTop: "10%" }}>About me</Text>

            <View style={{ width: 301, height: 92, marginTop: "1.5%", marginLeft: "5%" }}>
                <Text style={{ color: "#000", fontFamily: "Poppins", fontSize: 12, fontStyle: "normal", fontWeight: 400, lineHeight: 24, letterSpacing: -0.072 }}>{item.aboutMe}</Text>
            </View>

            <Pressable onPress={hireStudent} style={{ width: 342, height: 50, borderRadius: (0, 0, 10, 10), backgroundColor: "rgba(237.5, 64.5, 49, 1)", marginTop: "-1%" }}>
                <Text style={{ color: "#FFF", fontFamily: "Poppins", fontSize: 17, fontStyle: "normal", fontWeight: 700, lineHeight: 34, letterSpacing: 0.17, marginTop: "2.25%", marginLeft: "38.5%" }}>Hire Now</Text>
            </Pressable>

        </View>
    )
}