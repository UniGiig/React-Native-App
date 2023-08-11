import { Text, TextInput, View, Image, ScrollView, FlatList, TouchableOpacity, Pressable, StyleSheet } from "react-native";
import { useEffect, useState } from 'react';
import Svg, { Path } from "react-native-svg";
import { useSelector } from "react-redux";
import firestore from '@react-native-firebase/firestore';
import apis from "../../../api_services/apis"
import { endpoints } from "../../../api_services/endpoints";
import Job from "../../../components/InboxJob";

export default function InboxScreen({ navigation }) {
    const token = useSelector(state => state.auth.token)

    const [data, setData] = useState([])
    const [refreshing, setRefreshing] = useState(false)

    const updateFirestore = async () => {
        if (!token) {
            // Save some firebase money when we anyways can't use the data
            return
        }

        const docs = await firestore().collection("chats").where("gigId", "array-contains-any", ["64a72bc70c5bca4d2f99db7d"]).get()
        const newTmp = docs.docs.map(async doc => {
            const chatNum = (await doc.ref.collection("chats").count().get()).data().count
            console.log(chatNum);
            if (chatNum > 0) {
                const latestMessage = await doc.ref.collection("chats").orderBy("createdAt", "desc").limit(1).get()
                const gig = await apis.getApiCallPromise(endpoints.gigInfo, doc.data().gigId, token)
                item = {
                    _id: doc.get("gigId"),
                    name: gig.data[0]?.userData?.name ?? 'name',
                    duration: '3 hours',
                    category: gig.data[0].category,
                    description: latestMessage.docs[0].get("text")
                }
            } else {
                item = false
            }
            return item
        })
        const countTmp = await Promise.all(newTmp)
        console.log(countTmp)

        const newData = countTmp.filter(a=>(a ? true : false))
        console.log(newData)

        setData(newData)
    }

    useEffect(() => {
        updateFirestore()
    }, [])

    const refresh = () => {
        setRefreshing(true)
        updateFirestore()
        setRefreshing(false)
    }

    return (

            <>
              <View style={styles.outerView}>
               
                <View style={styles.innerView}>
                  <Svg
                    width={27}
                    height={27}
                    viewBox="0 0 27 27"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={styles.svgIcon}
                  >
                   <Path
                            d="M20.285 18.694l4.818 4.817-1.592 1.592-4.817-4.818a10.08 10.08 0 01-6.319 2.215C6.786 22.5 2.25 17.964 2.25 12.375S6.786 2.25 12.375 2.25 22.5 6.786 22.5 12.375a10.08 10.08 0 01-2.215 6.32zm-2.257-.835a7.85 7.85 0 002.222-5.484A7.874 7.874 0 0012.375 4.5 7.874 7.874 0 004.5 12.375a7.874 7.874 0 007.875 7.875 7.85 7.85 0 005.484-2.222l.17-.169z"
                            fill="#000"
                        />
                  </Svg>
        
                  <Image
                    source={require("../../../../assets/filter.png")}
                    style={styles.imageIcon}
                  />
                </View>
              </View>
        
              <View>
                <TextInput
                  style={styles.textInput}
                  placeholder="Search"
                />
        
                <Svg
                  width={22}
                  height={20}
                  viewBox="0 0 22 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={styles.svgSearchIcon}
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
                renderItem={({ item }) => <Job data={item} navigation={navigation} userId={userId} />}
                style={styles.flatList}
                keyExtractor={item => item._id}
                contentContainerStyle={{
                  alignItems: "center",
                }}
                refreshing={refreshing}
                onRefresh={refresh}
              />
            </>
          );
        };
        
        const styles = StyleSheet.create({
          outerView: {
            flexDirection: "row",
            marginTop: "8%",
            alignContent: "space-between",
            justifyContent: "space-between",
          },
          inboxText: {
            color: "#263238",
            fontFamily: "Mazzard",
            fontSize: 22,
            fontStyle: "normal",
            fontWeight: "700",
            lineHeight: 34,
            letterSpacing: 0.22,
            marginLeft: "8%",
          },
          innerView: {
            flexDirection: "row",
          },
          svgIcon: {
            width: 27,
            height: 27,
          },
          imageIcon: {
            width: 22,
            height: 22,
          },
          textInput: {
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
            height: 50,
          },
          svgSearchIcon: {
            width: 22,
            height: 20,
            marginLeft: "12%",
            marginTop: "-8.5%",
          },
          flatList: {
            marginTop: "10%",

          },
        });
        