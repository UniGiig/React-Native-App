import { useContext, useState } from "react";
import { StyleSheet, TextInput, Text, View } from "react-native";
import { SetStateContext, StateContext } from "../../../StateContext";
import Button from "../../components/Button";
import { SharedStyles, buttonStyles } from "../SharedStyles";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebase";
import Constants from 'expo-constants';

export default function SetUp1Screen({ route, navigation }) {
    const { destination } = route.params;

    const apiUrl = Constants.expoConfig.extra.apiURL;

    const state = useContext(StateContext)

    const [firstName, setFirstName] = useState()
    const [lastName, setLastName] = useState()
    const [zipcode, setZipcode] = useState()
    const [number, setNumber] = useState()
    const [description, setDescription] = useState()

    return (
        <View style={styles.content}>
            <Text style={styles.heading}>
                Setup your profile
            </Text>
            <Text>
                This information needs to be accurate.
            </Text>
            <View style={SharedStyles.flexbox}>
                <Text>First name: </Text>
                <TextInput 
                    value={firstName}
                    onChangeText={setFirstName}
                    placeholder="John"
                    style={styles.name}
                    autoComplete="given-name"
                    textContentType="givenName"
                />
            </View>
            <View style={SharedStyles.flexbox}>
                <Text>Last name: </Text>
                <TextInput 
                    value={lastName}
                    onChangeText={setLastName}
                    placeholder="Doe"
                    style={styles.name}
                    autoComplete="family-name"
                    textContentType="familyName"
                />
            </View>
            <View style={SharedStyles.flexbox}>
                <Text>Zipcode: </Text>
                <TextInput 
                    value={zipcode}
                    onChangeText={setZipcode}
                    placeholder="123456"
                    inputMode="numeric"
                    textContentType="postalCode"
                />
            </View>
            {/* TODO: Add better phonenumber, with validation */}
            <View style={SharedStyles.flexbox}>
                <Text>Phone Number: </Text>
                <TextInput 
                    value={number}
                    onChangeText={setNumber}
                    placeholder="1234567890"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    textContentType="telephoneNumber"
                />
            </View>
            <View>
                <Text style={styles.heading}>Why should someone decide to hire you? </Text>
                <TextInput 
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Enter a resume here"
                />
            </View>
            <Button onPress={async () => {
                    ref = state.ref
                    await updateDoc(ref, {
                        firstName,
                        lastName,
                        zipcode,
                        phoneNumber: number,
                        description
                    })
                    // navigation.navigate("Sign Up 2")
                    const response = await fetch(`${apiUrl}/otp/create`, {
                        method: "POST",
                        headers: {
                        "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            phoneNumber: '+1' + number
                        }),
                    });
                    navigation.navigate("OTP", {
                        number: '+1' + number,
                        destination: destination
                    })
                }}
                style={StyleSheet.create({
                    button: StyleSheet.compose(buttonStyles.button, styles.button),
                    text: buttonStyles.text
                })}
            />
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
    heading: {
        fontWeight: "500",
        fontSize: 30
    },
    name: {
        borderColor: 'red',
        borderWidth: 1
    },
    button: {
        marginLeft: '0%'
    }
})
