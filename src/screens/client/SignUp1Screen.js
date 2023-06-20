import { useContext, useState } from "react";
import { StyleSheet, TextInput, Text, View } from "react-native";
import { SetStateContext, StateContext } from "../../../StateContext";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebase";
import Checkbox from 'expo-checkbox';
import { SharedStyles, buttonStyles } from "../SharedStyles";
import Button from "../../components/Button";

export default function SignUp1Screen({ route, navigation }) {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [address, setAddress] = useState('')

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
                value={address}
                onChangeText={setAddress}
                placeholder="123 Main Street, CA 45678"
            />
            <Button title="Next" onPress={async () => {
                await updateDoc(state.ref, {
                    firstName,
                    lastName,
                    address,
                    setup: true
                })
                console.log(state);
                setState({
                    ...state,
                    stage: 2
                })
            }}
            style={{
                button: StyleSheet.compose(buttonStyles.button, styles.button),
                text: buttonStyles.text
            }} />
        </View>
    )
}

const styles = StyleSheet.create({
    content: {
        margin: "2%",
        alignItems: "center",
        justifyContent: "space-around"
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
    },
    button: {
        marginLeft: 0
    }
})