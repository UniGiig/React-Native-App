import { useContext, useState } from "react";
import { StyleSheet, TextInput, View, Text } from "react-native";
import { StateContext } from "../../../StateContext";
import Button from "../../components/Button";
import Constants from 'expo-constants';
import { SharedStyles } from "../SharedStyles";

// Not exporting because structure needs review
// TODO: Review this function
function PhoneNumberScreen({ navigation }) {
    const state = useContext(StateContext)

    const [number, setNumber] = useState(state.user.phoneNumber)
    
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
            />
            <Button 
                title="Submit"
                onPress={async () => {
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
                        number: '+1' + number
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