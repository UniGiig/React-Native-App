import {
    View,
    Text,
    TextInput,
    ScrollView,
    Image,
    Pressable,
    Alert,
    KeyboardAvoidingView
} from 'react-native';
import { useState } from 'react';
import { AntDesign, Entypo } from '@expo/vector-icons';
import { fontSize } from '../../../constants/responsive';
import { verticalScale } from '../../../constants/responsive';
import { useDispatch, useSelector } from 'react-redux';
import { addComment } from '../../../redux/reducers/postScreenReducer';
import { boringApiPostRequest } from '../../../api_services/apis';
import { endpoints } from '../../../api_services/endpoints';
import { apiPostRequest } from '../../../redux/reducers/otpDataReducer';
import { foundGig } from '../../../redux/reducers/authReducer';
import { subtractDateAndFormat } from '../../../utils/date';


export default function ReviewPostScreen({ navigation, route }) {
    const postData = useSelector(state => state.postScreen);
    const token = useSelector(state => state.auth.token);
    const dispatch = useDispatch();

    const [comment, setComment] = useState('')
    return (
        <ScrollView>
            <View style={{ paddingRight: 20, paddingLeft: 20, alignItems: "center", marginTop: 60 }} >
            <Image style={{alignSelf:"center",marginTop:"-10%", width:138,height:138}}source={require('../../../../assets/Ellipse11392-removebg-preview.png')}  />

                <Text style={{ fontSize: 17, fontWeight: 'bold', paddingBottom: "10%", paddingTop: "10%" }}>{postData.title}</Text>
                <Text style={{ paddingTop: "10%", paddingBottom:"10%", fontSize: 13 }}>{postData.description}</Text>

                <View style={{ alignSelf: "flex-start", justifyContent: "space-between" }}>

                    <View style={{ flexDirection: "row", fontSize: 20, paddingTop: "1%",paddingBottom:"3%" }}>
                        <Text style={{ fontSize: 20,  fontWeight: 700, letterSpacing: 0.16, color: 'rgba(242,101,72,1)' }}>${postData.price}/hr</Text>
                        <Text style={{ fontSize: 20, fontWeight: "semibold" }}>{(postData.priceNegotiable === true) && '     Negotiable'}</Text>
                    </View>

                    <Text style={{ fontSize: 20, paddingBottom: "3%" }}>
                        Duration: {subtractDateAndFormat(new Date(postData.endDate), new Date(postData.startDate))}
                    </Text>
                    <Text style={{ fontSize: 20, paddingBottom: "3%" }}>
                        <AntDesign name="calendar" size={24} color="black" /> {(new Date(postData.startDate)).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </Text>
                    <Text style={{ fontSize: 20, paddingBottom: "3%" }}>
                        <AntDesign name="clockcircleo" size={24} color="black" />  {(new Date(postData.startDate)).toLocaleTimeString().slice(0, -6)}
                    </Text>
                    {postData.showAddress && <Text style={{ fontSize: 20, paddingBottom: "2%" }}>
                        <Entypo name="map" size={20} color="black" /> {postData.address}
                    </Text>}

                </View>
                {/* <TextInput placeholder="Comments" value={comment} onChangeText={setComment} style={{ marginBottom: 15, fontSize: fontSize(15), height: verticalScale(100), width: undefined, alignSelf: 'stretch', borderRadius: 10, borderWidth: 1, borderColor: "gray", paddingLeft: 10 }} /> */}

                <Pressable
                    style={{
                        paddingVertical: 10,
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
                        // dispatch(addComment(comment))
                        dispatch(apiPostRequest({
                            endPoint: endpoints.postGig,
                            data: {
                                title: postData.title,
                                description: postData.description,
                                category: postData.category,
                                
                                address: postData.address,
                                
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
                            action: foundGig(),
                            success: () => {
                                navigation.navigate("Home Stack")
                                Alert.alert("Your gig is successfully posted")
                            },
                            failure: Alert.alert
                        }))
                    }}
                >
                    <Text style={{ fontSize: 25, alignItems: "center" }}>Post</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

