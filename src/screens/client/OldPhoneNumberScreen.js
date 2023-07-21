import { useCallback, useContext, useEffect, useState } from "react";
import { StyleSheet, TextInput, View, Text, Alert } from "react-native";
import { SetStateContext, StateContext } from "../../../StateContext";
import Button from "../../components/Button";
import Constants from 'expo-constants';
import { SharedStyles } from "../SharedStyles";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { useDispatch, useSelector } from "react-redux";
import { colors } from "../../constants/colors";
import commonStyles from "../../constants/commonStyle";
import { login } from "../../redux/reducers/loginReducer"

// Not exporting because structure needs review
// TODO: Review this function
export default function PhoneNumberScreen({ navigation }) {
    const dispatch = useDispatch()
    const data = useSelector((state) => state.login.loginData)
    const [number, setNumber] = useState()

    const apiUrl = Constants.expoConfig.extra.apiURL;

    const [error, setError] = useState('')

    function handleApi(){
        apis.postApiCall(endpoints.createOTP,{},(res)=>{
        
            console.log(res)
        }, error => {
            console.log(error)
        })
    }

    const renderText = useCallback(() => (<Text style={{fontSize:20,color:colors.RED}}>{data}</Text>), [data])
    return (
        <View style={commonStyles.parentStyle}>
            <View>
                <Text error={SharedStyles.error_txt}>
                    { error ? error : ''}
                </Text>
            </View>
            {renderText()}
            <Button 
                title="tap To change in redux"
                onPress={()=>{dispatch(login(number))}}
            />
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
                    // await fetch(`${apiUrl}/otp/create`, {
                    //     method: "POST",
                    //     headers: {
                    //       "Content-Type": "application/json",
                    //     },
                    //     body: JSON.stringify({
                    //         phoneNumber: '+1' + number
                    //     }),
                    //   });
                    
                    // setState({
                    //     ...state,
                    //     destinationProps: {
                    //         destination: dbData.empty ? 'Sign Up 1' : 2
                    //     },
                    //     ref: dbData.empty ? await addDoc(collection(db, 'clients'), {}) : state.ref
                    // })
                    // navigation.navigate("OTP", {
                    //     number: '+1' + number,
                    //     table: 'clients'
                    // })
                }}
            />
        </View>
    )
}

    const styles = StyleSheet.create({
        input: {
            marginLeft: "20%",
            marginTop: "10%",
            
        }
    })