import {
    View,
    Text,
    TextInput,
    ScrollView,
    Image,
    Pressable
} from 'react-native';
import { useState } from 'react';
import { AntDesign, Entypo } from '@expo/vector-icons';
import { fontSize } from '../../constants/responsive';
import { verticalScale } from '../../constants/responsive';
import { useDispatch, useSelector } from 'react-redux';
import { addComment } from '../../redux/reducers/postScreenReducer';
import { boringApiPostRequest } from '../../api_services/apis';
import { endpoints } from '../../api_services/endpoints';


export default function ReviewPostScreen({ navigation, route }) {
    const postData = useSelector(state => state.postScreen);
    const token = useSelector(state => state.auth.token);
    const dispatch = useDispatch();

    const [comment, setComment] = useState('')
    return (
        <ScrollView>
            <View style={{ paddingRight: 20, paddingLeft: 20, alignItems: "center", marginTop: 60 }} >
                <Text onPress={() => { navigation.navigate('ReviewHire', route.params) }}>📍</Text>
                <Text style={{ fontWeight: "bold", fontSize: 30, paddingBottom: 30, paddingTop: 10 }}>Review</Text>
                {/* <Image source={require('../../Ellipse11126.png')} /> */}
                <Text style={{ fontSize: 17, fontWeight: 'bold', paddingBottom: 10, paddingTop: 10 }}>{postData.title}</Text>
                <Text style={{ paddingTop: 20, fontSize: 20, fontWeight: "bold", paddingBottom: 1 }}>{postData.description}</Text>
                <Text style={{ fontSize: 20, fontWeight: 'bold', paddingBottom: 10 }}>{postData.category}</Text>

                <View style={{ flexDirection: "row", justifyContent: "space-between", width: "100%" }}>
                    <Text style={{ color: "red", fontWeight: 'bold', fontSize: 16, alignSelf: 'flex-start' }}></Text>

                </View>

                <View style={{ alignSelf: "flex-start", fontSize: 20, justifyContent: "space-between", height: "20%", marginBottom: 30, paddingBottom: 30 }}>

                    <View style={{ flexDirection: "row", fontSize: 20, paddingBottom: 15 }}>
                        <Text style={{ fontSize: 20, paddingBottom: 15, fontWeight: 700, letterSpacing: 0.16, color: 'rgba(242,101,72,1)' }}>${postData.price}/hr</Text>
                        <Text style={{ fontSize: 20, paddingBottom: 15, fontWeight: "bold" }}>{(postData.dateTimeFlexible === true) ? '     Negotiable' : '    not Negotiable'}</Text>

                    </View>

                    <Text style={{ fontSize: 20, paddingBottom: 15 }}>Duration: 3 hours</Text>

                    <View style={{ flexDirection: "row", fontSize: 20, fontWeight: 400, lineHeight: 34, letterSpacing: 0.13, paddingBottom: 20 }}>

                        <Text style={{ fontSize: 20, paddingBottom: 15 }}><AntDesign name="calendar" size={24} color="black" /> {(new Date(postData.startDate)).toLocaleDateString()}                          </Text>
                        <Text style={{ fontSize: 20 }}><AntDesign name="clockcircleo" size={24} color="black" />{(new Date(postData.startDate)).toLocaleTimeString().slice(0, -6)} </Text>
                    </View>
                    <Text style={{ fontSize: 20 }}><Entypo name="map" size={20} color="black" /> 124 Street, USA</Text>

                </View>
                <TextInput placeholder="Comments" value={comment} onChangeText={setComment} style={{ marginTop: 35, marginBottom: 15, fontSize: fontSize(15), height: verticalScale(100), width: undefined, alignSelf: 'stretch', borderRadius: 10, borderWidth: 1, borderColor: "gray", paddingLeft: 10 }} />

                <Pressable
                    style={{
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
                                title: postData.title,
                                description: postData.description,
                                category: postData.category,
                                
                                address: 'IDK',
                                
                                price: postData.price,
                                isPriceNegotiable: postData.priceNegotiable,

                                isShowMobileNo: postData.showNumber,
                                isShowLocation: postData.showAddress,

                                comment: postData.comment,

                                dateTime: postData.startDate,
                                endDateTime: postData.endDate,
                                isDateTimeFlexible: postData.dateTimeFlexible,
                            },
                            token: token,
                        })
                    }}
                >
                    <Text style={{ fontSize: 25, alignItems: "center" }}>Post</Text>
                </Pressable>
            </View>
        </ScrollView>


    );
}

