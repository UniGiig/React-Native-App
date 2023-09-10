import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import apis, { boringApiPostRequest } from '../../api_services/apis';
import { endpoints } from '../../api_services/endpoints';
import { useSelector } from 'react-redux';

export default function RateScreen({ route: { params: { gigId, studentId } }, navigation }) {
    const list = [1, 2, 3, 4, 5]
    const [stars, setStars] = useState(0)
    const token = useSelector(state => state.auth.token)
    const [review, setReview] = useState('')

    const rateGig = () => {
        boringApiPostRequest({
            endPoint: endpoints.client.rate,
            token,
            data: {
                rating: stars,
                review,
                studentId,
                gigId
            },
            success: () => {
                Alert.alert('Success', 'You have successfully rated the student')
                navigation.navigate('MyGigs')
            }
        })
    }

    return (
        <ScrollView>
            <View style={{ marginLeft: "15%", marginRight: "15%", marginTop: "10%" }}>

                <Image style={{ alignSelf: "center", marginTop: "10%", height: 78, width: 78 }} source={require('../../../assets/Ellipse11392-removebg-preview.png')} />

                <Text style={{ fontSize: 17, fontWeight: 400, lineHeight: 34, color: "#263238", marginTop: "10%" }}> Review the student William Jones for their service provided</Text>
                <View style={{ flexDirection: "row", width: 200, justifyContent: "space-between", marginTop: "10%" }}>

                    {list.map((key, index) => (
                        <Pressable onPress={() => setStars(index + 1)} key={key}>
                            <AntDesign name="star" size={30} color={stars > index ? "red" : "black"} />
                        </Pressable>
                    ))}

                </View>

                <Text style={{ fontSize: 15, fontWeight: 400, marginTop: "20%", lineHeight: 19.50 }}>Comments</Text>

                <TextInput
                    style={{
                        alignSelf: "center",
                        width: 317,
                        height: 192,
                        borderRadius: 8,
                        borderWidth: 1,
                        borderStyle: "solid",
                        borderColor: "rgba(0, 0, 0, 0.22)",
                        marginTop: 15
                    }}
                    placeholderTextColor={"rgba(0, 0, 0, 0.45)"}
                    multiline={true}
                    onChangeText={setReview}
                    value={review}
                />
                <Pressable
                    style={{
                        paddingTop: 15,
                        width: '80%',
                        height: 58,
                        backgroundColor: 'rgba(238, 75, 27, 1)',
                        alignSelf: 'center',
                        alignItems: 'center',
                        borderRadius: 11,
                        marginTop: "5%",
                        marginBottom: 25,
                    }}
                    onPress={rateGig}
                >
                    <Text style={{ fontSize: 25, alignItems: "center" }} >Submit</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    option: { fontSize: 20 },
    switches: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: "55%"
    }
})