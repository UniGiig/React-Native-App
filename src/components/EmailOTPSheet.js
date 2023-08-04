import { Text, View } from "react-native";
import OTPInputView from '@twotalltotems/react-native-otp-input'
import { useContext, useState } from "react";
import BottomSheet, { BottomSheetTextInput } from "@gorhom/bottom-sheet";
import { SharedStyles } from "../screens/SharedStyles";
import { useDispatch, useSelector } from "react-redux";
import { endpoints } from "../api_services/endpoints";
import { boringApiPostRequest } from "../api_services/apis";


export default function EmailOTPSheet({ navigation }) {
    const token = useSelector(state => state.auth.token)
    const studentAuthData = useSelector(state => state.otpData)

    const [error, setError] = useState('')

    return (
        <BottomSheet snapPoints={["50%", "80%"]} index={0}>
            <View>
                <Text error={SharedStyles.error_txt}>
                    { error ? error : ''}
                </Text>
            </View>
            <OTPInputView pinCount={6} onCodeFilled={async code => {
                    boringApiPostRequest({
                        endPoint: endpoints.verifyEmailOtp,
                        data: {
                            email: studentAuthData.email,
                            otp: code
                        },
                        failure: setError,
                        success: () => {
                            navigation.navigate("Student Sign Up 1")
                        },
                        token
                    })
                }}
                style={{
                    width: "80%",
                    height: 200,
                    marginLeft: "10%"
                }}
            />
        </BottomSheet>
    )
}
