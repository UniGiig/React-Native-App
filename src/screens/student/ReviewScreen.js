import { Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { StateContext } from "../../../StateContext";

export default function ReviewScreen({ navigation, route }) {
    const state = useContext(StateContext)
    const item = state.tmpData

    return (
        <>
            <Pressable style={{ alignItems: "center" }}>
                <Text onPress={() => navigation.navigate("Home")}>
                    <Ionicons name="checkmark" size={90} color="green" />
                </Text>
            </Pressable>
            <Text
                onPress={() => navigation.navigate("Home")}
                style={{
                    fontSize: 40,
                    paddingTop: 1,
                    alignItems: "flex-start",
                    paddingBottom: 20,
                }}
            >
                {" "}
                Review and Apply
            </Text>
            <Text
                onPress={() => navigation.navigate("Home")}
                style={{ fontSize: 20, paddingTop: 1 }}
            >
                {" "}
                Dont worry, you wont be billed until your task is complete{" "}
            </Text>

            <Text style={{ fontWeight: "bold", fontSize: 25, paddingTop: 25 }}>
                {item.title}
            </Text>

            <Text style={{ fontSize: 15, paddingTop: 15 }}>
                {" "}
                ⬛️ {item.date.toDate().toLocaleDateString()}
            </Text>
            <Text style={{ fontSize: 15, paddingTop: 15 }}>⬛️ {item.date.toDate().toLocaleTimeString()}</Text>
            <Text style={{ fontSize: 15, paddingTop: 15 }}>⬛️ 3 Hours</Text>

            <Text style={{ fontSize: 15, paddingTop: 15, paddingBottom: 20 }}>
                ⬛️ ${item.price}/hr
            </Text>

            <Pressable
                style={{
                    paddingTop: 10,
                    width: 300,
                    height: 50,
                    backgroundColor: "gray",
                    //alignContent:"center",
                    alignSelf: "center",
                    alignItems: "center",
                    borderRadius: 60,
                }}
                onPress={() => {
                    Alert.alert("You have successfully aplied for the Gig");
                }}
            >
                <Text style={{ fontSize: 25, alignItems: "center" }}>Apply</Text>
            </Pressable>
        </>
    );
}
