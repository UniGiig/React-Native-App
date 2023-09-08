import { useState, useEffect } from "react";
import { Text, View, Pressable, Image, ScrollView } from "react-native";
import apis, { boringApiPostRequest } from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { useSelector } from "react-redux";
import { subtractDateAndFormat } from "../../utils/date";
import constants from "../../constants/constants";


export default function ApplyScreen({ navigation, route: { params: data } }) {
    const [item, setItem] = useState({})
    const image = (item.userData?.profilePicture || item.userId?.profilePicture) ? { uri: item.userData?.firstName || item.userId?.firstName } : constants.defaultProfilePic
    // const [image, setImage] = useState(constants.defaultProfilePic)
    const token = useSelector(state => state.auth.token)

    const updateData = async () => {
        const items = await apis.getApiCallPromise(endpoints.gigInfo, data, token)
        setItem(items.data[0])
    }
    useEffect(() => {
        updateData()
    }, [data])

    return (
        <ScrollView>
            <View style={{ marginLeft: 20, marginRight: 20 }}>
                <View style={{ justifyContent: "center" }}>
                    <Image style={{ alignSelf: "center", width: 93, height: 93, marginTop: 100 }} source={require('../../../assets/teenyicons_tick-circle-solid.png')} />
                    <Image style={{ position: "relative", alignSelf: "center", bottom: 150, right: -10 }} source={require('../../../assets/groupdots.png')} />
                </View>

                <Text style={{ textAlign: "center", color: 'rgba(0, 0, 0, 0.75)', fontSize: 21, fontWeight: '600', lineHeight: 31, marginTop: -80, marginBottom: 20 }}>Review and Apply</Text>
                <View style={{ marginLeft: 25, marginRight: 20, paddingTop: "5%", width: "85%", borderRadius: 10, justifyContent: "center", backgroundColor: "rgb(235,235,235)", borderShadow: 10 }}>

                    <View style={{ flexDirection: "row", marginTop: -10, justifyContent: "space-between", width: '100%' }}>
                        <Text style={{ fontSize: 15, marginLeft: 10, fontWeight: 600, lineHeight: 24, marginRight: 30, paddingTop: 10, width: '50%' }}>{item?.title}</Text>
                        <Image style={{ width: 58, height: 58, padding: 10, marginRight: "3%" }} source={image} />
                    </View >
                    <View style={{ flexDirection: "row", marginRight: 20, fontSize: 16, marginTop: 20, justifyContent: "space-between", marginLeft: 10 }}>
                        <Text style={{ color: 'red', fontSize: 16, fontWeight: 700 }}>${item.price}/hr</Text>
                        <Text style={{ fontSize: 16, fontWeight: 400 }}>{subtractDateAndFormat(new Date(item.endDateTime), new Date(item.dateTime))}</Text>
                        <Text style={{ fontSize: 16, fontWeight: 700 }}>{item.userData?.firstName || item.userId?.firstName  || "Name"}</Text>
                    </View>


                    <View style={{ flexDirection: "row", justifyContent: "space-between", marginLeft: 10, fontSize: 16, marginTop: 20, fontSize: 13, fontWeight: 400, lineHeight: 34, paddingBottom: 10 }}>
                        <Text>{new Date(item.dateTime).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</Text>
                        <Text>{new Date(item.dateTime).toLocaleTimeString()}</Text>
                    </View>
                    <Text style={{ marginLeft: 10, paddingBottom: '1%' }}>{item?.address}</Text>
                </View>
                <Pressable
                    style={{
                        paddingTop: 15,
                        width: '85%',
                        backgroundColor: '#F26647',
                        alignSelf: 'center',
                        alignItems: 'center',
                        borderRadius: 11,
                        marginTop: '9%',
                        marginBottom: 25,
                        paddingBottom: '4%'
                    }}

                    onPress={() =>
                        boringApiPostRequest({
                            endPoint: endpoints.applyGig,
                            data: {
                                gigId: data
                            },
                            token: token,
                            success: () => {
                                navigation.navigate("Home", {
                                    message: {
                                        title: "Applied to Gig",
                                        body: "You have succesfully aplied to your gig!"
                                    }
                                })
                            },
                            failure: e => {
                                navigation.navigate("Home", {
                                    message: {
                                        title: "Error",
                                        body: e
                                    }
                                })
                            }
                        })
                    }
                >

                    <Text style={{ fontSize: 23, color: "#FFF", fontWeight: '700' }} >Submit</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}
