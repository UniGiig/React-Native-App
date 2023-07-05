import { useCallback, useContext, useEffect, useState } from "react";
import { StyleSheet, TextInput, View, Text, Alert } from "react-native";
import { SetStateContext, StateContext } from "../../../StateContext";
import Button from "../../components/Button";
import Constants from 'expo-constants';
import { SharedStyles } from "../SharedStyles";
import { addDoc, and, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../firebase";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { useDispatch, useSelector } from "react-redux";
import { colors } from "../../constants/colors";
import actionType from "../../redux/actionType";
import commonStyles from "../../constants/commonStyle";


// Not exporting because structure needs review
// TODO: Review this function
export default function PhoneNumberScreen({ navigation }) {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)
const  dispatch = useDispatch()
    const login = useSelector((state) => state.loginReducers.loginData)
    const [number, setNumber] = useState()
    
    const apiUrl = Constants.expoConfig.extra.apiURL;

    const [error, setError] = useState('')
    useEffect(() => {

        handleApi()
    }, [])

function handleApi(){
    
    apis.postApiCall(endpoints.createOTP,{},(res)=>{
    
        console.log(res)
    },(error)=>{
        console.log(error)
    })
}
const updateRedux = () => {
    return {
      type:actionType.LOGIN,
      loginData: "data updated ",
    };
  };
  const renderText = useCallback(()=>{
return   <Text style={{fontSize:20,color:colors.RED}}>{login}</Text>
  },[login])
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
                onPress={()=>{dispatch(updateRedux)}}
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
                    // const dbData = await getDocs(query(collection(db, 'clients'), and(where('setup', '==', true), where('phoneNumber', '==', '+1' + number))))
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