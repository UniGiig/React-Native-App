import { useContext, useState } from "react";
import { StyleSheet, TextInput, Text, View } from "react-native";
import { SetStateContext, StateContext } from "../../../StateContext";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase";
import Checkbox from 'expo-checkbox';
import { SharedStyles } from "../SharedStyles";

export default function SignUp1Screen({ route, navigation }) {
    const user = route.params.db_user.data()
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const [firstName, setFirstName] = useState(user.firstName)
    const [lastName, setLastName] = useState(user.lastName)
    const [zipcode, setZipcode] = useState()
    const [email, setEmail] = useState(user.email)
    const [inCollege, setInCollege] = useState(true)

    return (
        <View style={styles.content}>
            <Text style={styles.title}>
                Welcome to Unigiig
            </Text>
            <Text style={styles.heading}>
                Setup your profile
            </Text>
            <Text>
                This information needs to be accurate.
            </Text>
            <TextInput 
                value={firstName}
                onChangeText={setFirstName}
                placeholder="John"
                style={styles.name}
            />
            <TextInput 
                value={lastName}
                onChangeText={setLastName}
                placeholder="Doe"
                style={styles.name}
            />
            <TextInput 
                value={zipcode}
                onChangeText={setZipcode}
                placeholder="123456"
                keyboardType="numeric"
            />
            <TextInput 
                value={number}
                onChangeText={setNumber}
                placeholder="1234567890"
                keyboardType="numeric"
            />
            <View style={styles.checkbox_container}>
                <Checkbox
                    value={!inCollege}
                    onValueChange={() => {
                        setInCollege(false)
                    }}
                    style={styles.checkbox}
                />
                <Text style={styles.checkbox_text}>
                    High School
                </Text>
            </View>
            <View style={styles.checkbox_container}>
                <Checkbox
                    value={inCollege}
                    onValueChange={() => {
                        setInCollege(true)
                    }}
                    style={styles.checkbox}
                />
                <Text style={styles.checkbox_text}>
                    College
                </Text>
                </View>
            
        </View>
    )
}

const styles = StyleSheet.create({
    content: {
        margin: "2%",
        alignItems: "center",
        justifyContent: "space-between"
    },
    checkbox_container: {
        display: "flex",
        flexDirection: 'row',
        flexWrap: "nowrap",
        margin: "1%"
    },
    checkbox: {
        borderRadius: 10
    },
    checkbox_text: {
        marginLeft: "2%"
    },
    title: {
        fontWeight: "500",
        fontSize: 40
    },
    heading: {
        fontWeight: "500",
        fontSize: 30
    },
    name: {
        borderColor: 'red',
        borderWidth: 1
    }
})