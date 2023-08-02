import {
    View,
    Text,
    TextInput,
    ScrollView,
    Image,
    Pressable,
    Alert
} from 'react-native';
import { useState, useEffect } from 'react';
import { AntDesign, Entypo } from '@expo/vector-icons';
import { verticalScale, fontSize } from '../../constants/responsive';
import { useDispatch, useSelector } from 'react-redux';
import { addComment } from '../../redux/reducers/postScreenReducer';
import apis, { boringApiPostRequest } from '../../api_services/apis';
import { endpoints } from '../../api_services/endpoints';
import { subtractDateAndFormat } from '../../utils/date';


export default function ReviewHireScreen({ navigation, route }) {
    const { gigId, applicantId } = route?.params
    const token = useSelector(state => state.auth.token);
    const dispatch = useDispatch();

    const [data, setData] = useState({})

    useEffect(() => {
        apis.getApiCall(endpoints.gigInfo, gigId, token, data => {
            setData(data?.data[0] || [])
        }, e=> {})
    }, [gigId])

    const [comment, setComment] = useState('')
    return (
        <ScrollView>
            <View style={{ paddingRight: 20, paddingLeft: 20, alignItems: "center", marginTop: 60 }} >
            <Image style={{alignSelf:"center",marginTop:"-10%", width:138,height:138}}source={require('../../../assets/Ellipse11392-removebg-preview.png')}  />

                {/* <Image source={require('../../Ellipse11126.png')} /> */}
                <Text style={{ fontSize: 17, fontWeight: 'bold', paddingBottom: "10%", paddingTop: "10%" }}>{data.title}</Text>
                <Text style={{ paddingTop: "10%", paddingBottom:"10%",fontSize: 20, fontWeight: "bold",alignSelf:"left" }}>{data.description}</Text>
                {/* <Text style={{ fontSize: 20, fontWeight: 'semibold', paddingBottom: 10 }}>{data.category}</Text> */}

             

                <View style={{ alignSelf: "flex-start", fontSize: 20, justifyContent: "space-between", height: "20%", marginBottom: 30, paddingBottom: 30 }}>

                    <View style={{ flexDirection: "row", fontSize: 20, paddingTop: "1%",paddingBottom:"-1%" }}>
                        <Text style={{ fontSize: 20,  fontWeight: 700, letterSpacing: 0.16, color: 'rgba(242,101,72,1)' }}>${data.price}/hr</Text>
                        <Text style={{ fontSize: 20, fontWeight: "semibold" }}>{(data.dateTimeFlexible === true) ? '     Negotiable' : '    Not negotiable'}</Text>
                    </View>

                    <Text style={{ fontSize: 20, paddingBottom: "3%" }}>Duration: {subtractDateAndFormat(new Date(data.dateTime), new Date())}</Text>
                    {/* <Text style={{ fontSize: 20, paddingBottom: "3%" }}>Duration: {subtractDateAndFormat(data.endDateTime, data.dateTime)}</Text> */}

                    <View style={{ flexDirection: "column", fontSize: 20, fontWeight: 400, lineHeight: 34, letterSpacing: 0.13 }}>
                        <Text style={{ fontSize: 20, paddingBottom:"10%" }}><AntDesign name="calendar" size={24} color="black" /> {(new Date(data.dateTime)).toLocaleDateString()}</Text>
                        <Text style={{ fontSize: 20 }}><AntDesign name="clockcircleo" size={24} color="black" />  {(new Date(data.dateTime)).toLocaleTimeString()} </Text>
                    </View>
                    <Text style={{ fontSize: 20 }}><Entypo name="map" size={20} color="black" />{data.address}</Text>

                </View>
                <TextInput placeholder="Comments" value={comment} onChangeText={setComment} style={{ marginBottom: 15, fontSize: fontSize(15), height: verticalScale(100), alignSelf: 'stretch', borderRadius: 10, borderWidth: 1, borderColor: "gray", paddingLeft: 10 }} />

                <Pressable
                    style={{
                        marginBottom:'1%',
                        paddingTop: 10,
                        width: 300,
                        height: 50,
                        backgroundColor: '#F26647',
                        //alignContent:"center",
                        alignSelf: 'center',
                        alignItems: 'center',
                        borderRadius: 11,
                        marginTop: 15,
                    }}
                    onPress={() => {
                        dispatch(addComment(comment))
                        boringApiPostRequest({
                            endPoint: endpoints.postGig,
                            data: {
                                applicantId,
                                gigId
                            },
                            token: token,
                            success: () => {
                                Alert.alert("Your have succesfully hired someone"),
                                navigation.navigate("Client Home Stack")
                            }
                        })
                    }}
                >
                    <Text style={{ fontSize: 25, alignItems: "center" }}>Hire</Text>
                </Pressable>
            </View>
        </ScrollView>


    );
}

