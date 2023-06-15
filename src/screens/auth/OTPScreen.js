import { Text, View } from "react-native";
import OTPInputView from '@twotalltotems/react-native-otp-input'
import Constants from 'expo-constants';
import { useContext, useState } from "react";
import { SetStateContext, StateContext } from "../../../StateContext";
import { SharedStyles } from "../SharedStyles";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebase";


export default function OTPScreen({ route, navigation }) {
    const { number, destination } = route.params
    const apiUrl = Constants.expoConfig.extra.apiURL;
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const [error, setError] = useState('')

    return (
        <View>
            <View>
                <Text error={SharedStyles.error_txt}>
                    { error ? error : ''}
                </Text>
            </View>
            <OTPInputView pinCount={6} autoFocusOnLoad onCodeFilled={async code => {
                console.log(code)
                const response = await fetch(`${apiUrl}/otp/verify`, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        phoneNumber: number,
                        code
                    }),
                  });
                const result = await response.text()
                console.log(result)
                if (result == 'true') {
                    const docReference = state.ref
                    await updateDoc(docReference, {
                        phoneVerified: true
                    })
                    const db_user = await getDoc(docReference)
                    navigation.navigate(destination || "Sign Up 1", {
                        phoneNumber: number
                    })
                } else {
                    setError("Invalid OTP")
                }
            }}
            style={{
                width: "80%",
                height: 200,
                marginLeft: "10%"
            }}
            />
        </View>
    )
}
