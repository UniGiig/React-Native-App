import { useState } from "react";
import { Platform, View, Text, Image, ScrollView, TouchableOpacity, Pressable, Animated, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";
import { useDispatch } from "react-redux";
import { apiPostRequest } from "../../../redux/reducers/otpDataReducer";
import { endpoints } from "../../../api_services/endpoints";
import { login } from "../../../redux/reducers/authReducer";
import { categories } from "../../../../staticData";

export default function StudentSignUp2({ navigation, route }) {
    const [selected, setSelected] = useState([])

    const [offset, setOffset] = useState(0);

    const dispatch = useDispatch();

    async function handleStudentSignUp(e) {
        dispatch(apiPostRequest({
            endPoint: endpoints.studentSignupFinish,
            data: {
                categories: selected
            },
            action: data => login({ isClient: false, status: data?.data?.status })
        }))
    }

    return (
        <>
            <View style={{ alignItems: "center", position: "absolute", top: 75, left: 0, right: 0, marginLeft: "auto", marginRight: "auto" }}>
                <View style={{ flexDirection: "row", marginBottom: 25, marginLeft: 50, marginRight: 50 }}>
                    <View style={{ width: (Dimensions.get("window").width - 120) / 2, height: 5, borderRadius: 11, backgroundColor: "#EC3229", marginRight: 20 }}></View>
                    <View style={{ width: (Dimensions.get("window").width - 120) / 2, height: 5, borderRadius: 11, backgroundColor: "#EC3229" }}></View>
                </View>
                <Text style={{ color: "#263238", fontFamily: "PoppinsBold", fontSize: 25, fontStyle: "normal", fontWeight: 600, lineHeight: 34, letterSpacing: 0.25 }}>Pick Gigs You Are</Text>
                <Text style={{ color: "#263238", fontFamily: "PoppinsBold", fontSize: 25, fontStyle: "normal", fontWeight: 600, lineHeight: 34, letterSpacing: 0.25 }}>Interested In</Text>
                <View style={{ flex: 1, flexDirection: "row", paddingHorizontal: 20, marginTop: 10 }}>
                    <ScrollView style={{ height: 510 }} showsVerticalScrollIndicator={false} onScroll={(event) => { setOffset(event.nativeEvent.contentOffset.y * 1.05) }} scrollEventThrottle={16}>
                        <View style={{ flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "flex-start", marginLeft: 30, marginTop: 10, columnGap: 20, rowGap: 20, marginBottom: 10 }}>
                            {
                                categories.map((categoryInfo, index) => {
                                    if (categoryInfo.wide) {
                                        return (
                                            <Pressable onPress={(e) => {
                                                value = selected.includes(categoryInfo.title)
                                                item_delete = selected.slice()
                                                item_delete.splice(selected.indexOf(selected.title), 1)
                                                setSelected(!value ? [...selected, categoryInfo.title] : item_delete)
                                            }} key={categoryInfo.id}>
                                                <View style={{ width: (Dimensions.get("window").width - 95), height: 105, borderRadius: 9, backgroundColor: selected.includes(categoryInfo.title) ? "#EE4C37" : "#fff", ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5 }, android: { elevation: 5 } }), justifyContent: "center", alignItems: "center", }}>
                                                    <View style={{ flex: 1, flexDirection: "row" }}>
                                                        <Image source={categoryInfo.source} style={{ alignSelf: "center", width: 60, height: 60 }}></Image>
                                                        <Text style={{ marginLeft: 15, alignSelf: "center", color: selected.includes(categoryInfo.title) ? "#fff" : "#000", textAlign: "center", fontFamily: "MazzardBold1", fontSize: 16 }}>{categoryInfo.title}</Text>
                                                    </View>
                                                </View>
                                            </Pressable>
                                        )
                                    } else {
                                        return (
                                            <Pressable onPress={(e) => {
                                                value = selected.includes(categoryInfo.title)
                                                item_delete = selected.slice()
                                                item_delete.splice(selected.indexOf(categoryInfo.title), 1)
                                                setSelected(!value ? [...selected, categoryInfo.title] : item_delete)
                                            }}
                                                key={categoryInfo.id}>
                                                <View style={{ width: (Dimensions.get("window").width - 115) / 2, height: 105, borderRadius: 9, backgroundColor: selected.includes(categoryInfo.title) ? "#EE4C37" : "#fff", ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5 }, android: { elevation: 5 } }) }}>
                                                    <View style={{ flex: 1 }}>
                                                        <Text style={{ color: "#000", textAlign: "center", fontFamily: "MazzardBold1", fontSize: 18, height: "10%" }}></Text>
                                                        <Image source={categoryInfo.source} style={{ flex: 1, aspectRatio: 1, alignSelf: "center" }}></Image>
                                                        <Text style={{ color: "#000", textAlign: "center", fontFamily: "MazzardBold1", fontSize: 18, height: "7%" }}></Text>
                                                        <Text style={{ color: selected.includes(categoryInfo.title) ? "#fff" : "#000", textAlign: "center", fontFamily: "MazzardBold1", fontSize: 16, height: "25%" }}>{categoryInfo.title}</Text>
                                                    </View>
                                                </View>
                                            </Pressable>
                                        )
                                    }
                                })
                            }

                            {categories.map((categoryInfo, index) => {
                                return (
                                    <Pressable onPress={(e) => {
                                        value = selected.includes(categoryInfo.title)
                                        item_delete = selected.slice()
                                        item_delete.splice(selected.indexOf(selected.title), 1)
                                        setSelected(!value ? [...selected, categoryInfo.title] : item_delete)
                                    }} key={categoryInfo.id}>
                                        <View style={[
                                            {
                                                width: categoryInfo.wide ? (
                                                    Dimensions.get("window").width - 95
                                                ) : (Dimensions.get("window").width - 115) / 2,
                                                height: 105,
                                                borderRadius: 9,
                                                backgroundColor: selected.includes(categoryInfo.title) ? "#EE4C37" : "#fff",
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
                                            }, categoryInfo.wide && {
                                                justifyContent: "center",
                                                alignItems: "center"
                                            }
                                        ]
                                            }>
                                            {categoryInfo.wide ? (
                                                <View style={{ width: (Dimensions.get("window").width - 95), height: 105, borderRadius: 9, backgroundColor: selected.includes(categoryInfo.title) ? "#EE4C37" : "#fff", ...Platform.select({ ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.14, shadowRadius: 5 }, android: { elevation: 5 } }), }}>
                                                    <View style={{ flex: 1, flexDirection: "row" }}>
                                                        <Image source={categoryInfo.source} style={{ alignSelf: "center", width: 60, height: 60 }}></Image>
                                                        <Text style={{ marginLeft: 15, alignSelf: "center", color: selected.includes(categoryInfo.title) ? "#fff" : "#000", textAlign: "center", fontFamily: "MazzardBold1", fontSize: 16 }}>{categoryInfo.title}</Text>
                                                    </View>
                                                </View>
                                            ) : (
                                                <View>
                                                    <View style={{ flex: 1 }}>
                                                        <Text style={{ color: "#000", textAlign: "center", fontFamily: "MazzardBold1", fontSize: 18, height: "10%" }}></Text>
                                                        <Image source={categoryInfo.source} style={{ flex: 1, aspectRatio: 1, alignSelf: "center" }}></Image>
                                                        <Text style={{ color: "#000", textAlign: "center", fontFamily: "MazzardBold1", fontSize: 18, height: "7%" }}></Text>
                                                        <Text style={{ color: selected.includes(categoryInfo.title) ? "#fff" : "#000", textAlign: "center", fontFamily: "MazzardBold1", fontSize: 16, height: "25%" }}>{categoryInfo.title}</Text>
                                                    </View>
                                                </View>
                                            )}
                                        </View>
                                    </Pressable>
                                )
                            })}


                        </View>
                    </ScrollView>
                    <View style={{ height: 500, width: 6, backgroundColor: "#e91b1b57", borderRadius: 8, marginTop: 10, overflow: "hidden" }}>
                        <Animated.View style={{ width: 6, borderRadius: 8, backgroundColor: "#E91B1B", height: 128, transform: [{ translateY: offset }] }}></Animated.View>
                    </View>
                </View>
                <TouchableOpacity onPress={handleStudentSignUp}>
                    <LinearGradient colors={["#F26647", "#E91B1B"]} style={{ borderRadius: 11, width: 319, height: 58.748, justifyContent: "center", alignItems: "center", marginTop: 25 }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                        <Svg width={48} height={15} viewBox="0 0 48 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <Path d="M.452 1.4H9.74v2.232H2.864v2.88H8.75v2.232H2.864V14H.452V1.4zM13.458 14h-2.25V4.64h2.25V14zM12.324 3.812c-.408 0-.75-.138-1.026-.414a1.427 1.427 0 01-.396-1.026c0-.408.132-.744.396-1.008A1.393 1.393 0 0112.324.95c.408 0 .75.138 1.026.414.276.264.414.6.414 1.008 0 .408-.138.75-.414 1.026-.264.276-.606.414-1.026.414zM15.374 14V4.64h2.25v1.134c.684-.936 1.62-1.404 2.808-1.404 1.056 0 1.932.348 2.628 1.044.708.708 1.062 1.578 1.062 2.61V14h-2.25V8.654c0-.612-.204-1.122-.612-1.53-.396-.408-.894-.612-1.494-.612-.612 0-1.122.204-1.53.612-.408.408-.612.918-.612 1.53V14h-2.25zm12.902 0h-2.25V4.64h2.25V14zM27.142 3.812c-.408 0-.75-.138-1.026-.414a1.427 1.427 0 01-.396-1.026c0-.408.132-.744.396-1.008A1.393 1.393 0 0127.142.95c.408 0 .75.138 1.026.414.276.264.414.6.414 1.008 0 .408-.138.75-.414 1.026-.264.276-.606.414-1.026.414zm9.98 3.078l-2.106.342c-.204-.612-.75-.918-1.638-.918-.384 0-.702.072-.954.216-.24.144-.36.342-.36.594 0 .312.276.564.828.756l1.926.648c.852.3 1.47.672 1.854 1.116.396.444.594 1.008.594 1.692 0 .948-.342 1.674-1.026 2.178-.672.504-1.566.756-2.682.756-1.116 0-2.01-.24-2.682-.72-.672-.492-1.074-1.17-1.206-2.034l2.106-.306c.084.336.282.606.594.81.324.204.738.306 1.242.306.444 0 .804-.078 1.08-.234.288-.168.432-.396.432-.684 0-.372-.348-.672-1.044-.9l-1.926-.612c-.792-.264-1.362-.6-1.71-1.008-.348-.408-.522-.942-.522-1.602 0-.948.324-1.668.972-2.16.66-.504 1.542-.756 2.646-.756 1.008 0 1.824.222 2.448.666.636.444 1.014 1.062 1.134 1.854zM38.735 14V.5h2.25v5.274c.696-.936 1.662-1.404 2.898-1.404 1.092 0 1.986.348 2.682 1.044.72.708 1.08 1.578 1.08 2.61V14h-2.232V8.654c0-.612-.21-1.122-.63-1.53-.42-.408-.948-.612-1.584-.612-.636 0-1.164.204-1.584.612-.42.408-.63.918-.63 1.53V14h-2.25z" fill="#fff" />
                        </Svg>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
            <View style={{ alignSelf: "center", flexDirection: "row", position: "absolute", bottom: 35 }}>
                <Pressable onPress={(e) => alert("Terms & Conditions")}>
                    <Text style={{ color: "#000", fontFamily: "PoppinsBold", fontSize: 13, fontStyle: "normal", fontWeight: 500, textDecorationLine: "underline", marginRight: 50 }}>Terms & Conditions</Text>
                </Pressable>
                <Pressable onPress={(e) => alert("Privacy Policy")}>
                    <Text style={{ color: "#000", fontFamily: "PoppinsBold", fontSize: 13, fontStyle: "normal", fontWeight: 500, textDecorationLine: "underline" }}>Privacy Policy</Text>
                </Pressable>
            </View>
        </>
    );
}