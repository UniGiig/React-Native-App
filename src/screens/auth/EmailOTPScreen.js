import { Text, View } from "react-native";
import OTPInputView from '@twotalltotems/react-native-otp-input'
import Constants from 'expo-constants';
import { useContext, useState } from "react";
import { SetStateContext, StateContext } from "../../../StateContext";
import { SharedStyles } from "../SharedStyles";
import { addDoc, collection, doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebase";


export default function EmailOTPScreen({ route, navigation }) {
    const { email, destination } = route.params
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
                const response = await fetch(`${apiUrl}/email/verify`, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email,
                        code
                    }),
                  });
                const result = await response.text()
                console.log(result)
                if (result == 'true') {
                    // TODO: Create a schema here to fill in with default values. This ensures that no value gives null - it gives [] or ''
                    const ref = await addDoc(collection(db, "students"), {
                        email,
                        emailVerified: true
                    })
                    setState({
                        ...state,
                        ref
                    })
                    if (destination == 'Home') {
                        setState({
                            ...state,
                            stage: 1
                        })
                    }
                    navigation.navigate(destination || "Sign Up 1")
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
