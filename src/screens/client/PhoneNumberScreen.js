import { useContext, useState } from "react";
import { StyleSheet, TextInput, View, Text } from "react-native";
import { SetStateContext, StateContext } from "../../../StateContext";
import Button from "../../components/Button";
import Constants from 'expo-constants';
import { SharedStyles } from "../SharedStyles";
import { addDoc, and, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../firebase";

// Not exporting because structure needs review
// TODO: Review this function
export default function PhoneNumberScreen({ navigation }) {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const [number, setNumber] = useState()
    
    const apiUrl = Constants.expoConfig.extra.apiURL;

    const [error, setError] = useState('')

    return (
        <View>
            <View>
                <Text error={SharedStyles.error_txt}>
                    { error ? error : ''}
                </Text>
            </View>
            <TextInput
                value={number}
                onChangeText={setNumber}
                style={styles.input}
                placeholder="Phone number"
                inputMode="numeric"
                autoComplete="tel"
                textContentType="telephoneNumber"
            />
            <Button 
                title="Submit"
                onPress={async () => {
                    // Check if they exist and their profile is setup
                    const dbData = await getDocs(query(collection(db, 'clients'), and(where('setup', '==', true), where('phoneNumber', '==', '+1' + number))))
                    await fetch(`${apiUrl}/otp/create`, {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            phoneNumber: '+1' + number
                        }),
                      });
                    setState({
                        ...state,
                        destinationProps: {
                            destination: dbData.empty ? 'Sign Up 1' : 2
                        },
                        ref: dbData.empty ? await addDoc(collection(db, 'clients'), {}) : state.ref
                    })
                    navigation.navigate("OTP", {
                        number: '+1' + number,
                        table: 'clients'
                    })
                }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    input: {
        marginLeft: "20%",
        marginTop: "10%",
        fontSize: 40
    }
})