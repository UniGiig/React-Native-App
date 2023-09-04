import { Text, TextInput, View, Image, ScrollView, FlatList, TouchableOpacity, Pressable } from "react-native";
import { useEffect, useState } from 'react';
import Svg, { Path } from "react-native-svg";
import { useSelector } from "react-redux";
import firestore from '@react-native-firebase/firestore';
import apis from "../../../api_services/apis"
import { endpoints } from "../../../api_services/endpoints";
import Job from "../../../components/InboxJob";
import { subtractDateAndFormat } from "../../../utils/date";
import constants from "../../../constants/constants";

export default function InboxScreen({ navigation }) {
    const token = useSelector(state => state.auth.token)

    const [data, setData] = useState([])
    const [refreshing, setRefreshing] = useState(false)
    const userId = useSelector(state => state.auth.tokenData._id);
    const userIds = useSelector(state => state.auth);
    console.log(JSON.stringify(userIds))

    const reduxGigs = useSelector(state => state.clientData.items)

    const updateFirestore = async () => {
        if (!token) {
            // Save some firebase money when we anyways can't use the data
            return
        }

        // const gigs = await apis.getApiCallPromise(endpoints.client.myGigs, '', token)
        alert(Object.keys(reduxGigs));

        // TODO: Get list of all of the client's gigs
        const docs = await firestore().collection("chats").where("use", "in", Object.keys(reduxGigs)).get()
        alert(docs.size);
        const newTmp = docs.docs.map(async doc => {
            const chatNum = (await doc.ref.collection("chats").count().get()).data().count
            console.log(chatNum);
            if (chatNum > 0) {
                const latestMessage = await doc.ref.collection("chats").orderBy("createdAt", "desc").limit(1).get()
                let gig;
                try {
                    gig = (await apis.getApiCallPromise(endpoints.client.applicantInfo(doc.get("gigId"), doc.get("userId")), '', token)).data
                } catch (error) {
                    gig = {}
                }
                const messagePostDate = latestMessage.docs[0].get("createdAt").toDate()
                console.log('gig');
                console.log(gig);
                item = {
                    _id: doc.get("gigId"),
                    id: doc.id,
                    name: gig?.userId?.firstName ?? "Error: This user has no name",
                    img: gig?.userId?.profilePicture ? {uri: gig.userId.profilePicture} : constants.defaultProfilePic,
                    durationDate: messagePostDate.getTime(),
                    duration: subtractDateAndFormat(new Date(), messagePostDate),
                    category: gig?.gigId?.title,
                    description: latestMessage.docs[0].get("text")
                }
            } else {
                item = false
            }
            return item
        })
        const countTmp = await Promise.all(newTmp)
        console.log('counttmp');
        console.log(countTmp)

        const newData = countTmp.filter(a=>!!a).sort((a, b)=>b.durationDate - a.durationDate)
        console.log('newdata');
        console.log(newData)

        setData(newData)
    }

    useEffect(() => {
        // alert("dfdsjkl;")
        updateFirestore()
    }, [token])

    const refresh = () => {
        setRefreshing(true)
        updateFirestore()
        setRefreshing(false)
    }

    return (
        <>
            <View style={{ flexDirection: "row", marginTop: "8%", alignContent: "space-between", justifyContent: "space-between" }}>
                <Text style={{ color: "#263238", fontFamily: "Mazzard", fontSize: 22, fontStyle: "normal", fontWeight: 700, lineHeight: 34, letterSpacing: 0.22, marginLeft: "8%" }}>Inbox</Text>
            </View>

            <View>
                <TextInput
                    style={{
                        alignSelf: 'center',
                        paddingLeft: 45,
                        display: "flex",
                        fontSize: 13,
                        fontStyle: "normal",
                        fontWeight: "400",
                        letterSpacing: -0.08,
                        marginTop: "6%",
                        borderWidth: 1,
                        borderColor: "rgba(0,0,0,0.49)",
                        backgroundColor: "#FFF",
                        borderRadius: 7,
                        width: 346,
                        height: 50
                    }} placeholder="Search" />

                <Svg
                    width={22}
                    height={20}
                    viewBox="0 0 22 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft: "12%", marginTop: "-8.5%" }}
                >
                    <Path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M.894 8.75C.894 4.378 4.697.833 9.387.833c4.691 0 8.494 3.545 8.494 7.917 0 1.886-.708 3.618-1.889 4.978l3.284 3.06c.35.326.35.854 0 1.18a.94.94 0 01-1.264 0l-3.284-3.062c-1.46 1.101-3.317 1.76-5.34 1.76-4.691 0-8.494-3.544-8.494-7.916zM9.387 2.5c-3.703 0-6.705 2.798-6.705 6.25S5.684 15 9.387 15c3.704 0 6.706-2.798 6.706-6.25S13.09 2.5 9.387 2.5zm-3.16 2.887a4.628 4.628 0 013.16-1.22c1.234 0 2.353.467 3.161 1.22.35.325.35.853 0 1.179a.94.94 0 01-1.264 0 2.772 2.772 0 00-1.897-.733c-.74 0-1.41.28-1.896.733a.94.94 0 01-1.265 0 .794.794 0 010-1.179z"
                        fill="#000"
                        fillOpacity={0.4}
                    />
                </Svg>
            </View>

            <FlatList
                data={data}
                renderItem={({ item }) => <Job data={item} navigation={navigation} userId={item.userId} />}
                style={{marginTop: "10%"}}
                keyExtractor={item => item.id}
                contentContainerStyle={{
                    alignItems: "center",
                }}
                refreshing={refreshing}
                onRefresh={refresh}
            />
        </>
    )

}
