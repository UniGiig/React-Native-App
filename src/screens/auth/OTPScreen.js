import { Text, View } from "react-native";
import OTPInputView from '@twotalltotems/react-native-otp-input'
import Constants from 'expo-constants';
import { useContext, useState } from "react";
import { SetStateContext, StateContext } from "../../../StateContext";
import { SharedStyles } from "../SharedStyles";
import { updateDoc } from "firebase/firestore";
import { db } from "../../../firebase";
// import * as Notifications from 'expo-notifications';


export default function OTPScreen({ route, navigation }) {
    const { number, table } = route.params
    const apiUrl = Constants.expoConfig.extra.apiURL;

    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const { destinationProps={} } = state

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
                    const ref = await updateDoc(state.ref, {
                        phoneVerified: true,
                        phoneNumber: number
                    })
                    setState({
                        ...state,
                        stage: typeof destinationProps.destination == 'number' ? destinationProps.destination : state.stage
                    })
                    navigation.navigate(destinationProps.destination || "Sign Up 1", {
                        ...state.destinationProps,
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

async function registerForPushNotificationsAsync() {
    let token;
  
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }
  
    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== 'granted') {
        alert('Failed to get push token for push notification!');
        return;
      }
      token = (await Notifications.getExpoPushTokenAsync()).data;
      console.log(token);
    } else {
      alert('Must use physical device for Push Notifications');
    }
  
    return token;
  }