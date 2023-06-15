import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SetStateContext, StateContext } from '../../../StateContext';
import { useContext, useState } from 'react';
import Button from '../../components/Button';
import { SharedStyles, buttonStyles } from '../SharedStyles';
import { doc, getDocs, setDoc, query, collection, where, addDoc } from 'firebase/firestore';
import { setUserProperties } from 'firebase/analytics';
import { db, auth } from '../../../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth/react-native';
import { SelectList } from 'react-native-dropdown-select-list';
import * as ImagePicker from 'expo-image-picker';
import Constants from 'expo-constants';
import Input from '../../components/Input';

export default function RegisterScreen({ navigation }) {
    const apiUrl = Constants.expoConfig.extra.apiURL;

    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const [isValid, setIsValid] = useState()

    // Do NOT use function
    // https://docs.expo.dev/versions/latest/sdk/imagepicker/
    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.All,
          allowsEditing: true,
          aspect: [1, 1],
          quality: 1,
        });
    
        console.log(result);
    
        if (!result.canceled) {
          setImage(result.assets[0].uri);
        }
      };

    const [email, setEmail] = useState('')

    const [error, setError] = useState(false)
    const [userExists, setUserExists] = useState(false)

    const errors = {
        username_used: "This Username is already taken"
    }

    return (
        <View style={SharedStyles.signin_content}>
            <Text style={SharedStyles.signin_header}>Register to create an account</Text>
            <Text style={SharedStyles.h2}>Enter a edu email</Text>
            <View>
                <Text error={SharedStyles.error_txt}>
                    { error ? error : ''}
                </Text>
            </View>
            {/* Following code commented out for commit(Pure copy paste) */}
            {/*
            <View>
                <Button 
                    title={
                        'Replace with profile picture' || 'Replace with stock profile picture'
                    }
                    onPress={pickImage}
                />
            </View>
                */}
            <Input 
                placeholder="Email"
                style={SharedStyles.username_text}
                onChangeText={setEmail}
                text={email}
                autoComplete='email'
                inputMode='email'
                pattern={[
                    ".{3,}@.{3,}[.].{2,}",
                    ".{3,}@.{3,}[.]edu"
                ]}
                onValidation={setIsValid}
            />
            <Text style={{ color: isValid && isValid[0] ? 'green' : 'red' }}>
                Rule 1: Has to be valid email
            </Text>
            <Text style={{ color: isValid && isValid[1] ? 'green' : 'red' }}>
                Rule 2: Must have the edu extension
            </Text>
            
            {userExists && (
                <Pressable onPress={()=>{
                    navigation.navigate("Login", {
                        email
                    })
                }}
                >
                    <Text>An account with this username already exists, go to 
                        <Text style={{color: 'blue', fontSize: 15}}> login</Text>
                    ?</Text>
                </Pressable>
            )}

            <Button 
                onPress={async ()=>{
                        /*
                        createUserWithEmailAndPassword(auth, email, password)
                        .then(async userCredential => {
                            await setDoc(doc(db, "users", userCredential.user.uid), {
                                firstName,
                                lastName,
                                email
                            });
                            setState({
                                ...state,
                                user: userCredential.user
                            });
                        }).catch(e=>{
                            setError(e.message)
                        })
                        // */

                        if (!(isValid && isValid[1])) {
                            setError("Email did not pass requirements")
                            return
                        }
                        
                        const q = query(collection(db, "students"), where("email", "==", email.toLowerCase()));
                        const docs = await getDocs(q)

                        if (!docs.empty) {
                            setUserExists(true)
                            return
                        }

                        setState({
                            ...state,
                            role: 'student'
                        })
                        // /*
                        await fetch(`${apiUrl}/email/create`, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                                email
                            }),
                        });
                        navigation.navigate("Email OTP", {
                            email: email.toLowerCase()
                        })
                        // */
                    }}
                title="Register"
                style={{
                    button: StyleSheet.compose(buttonStyles.button, {marginTop: "8%"}),
                    text: buttonStyles.text
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    text: {
      fontWeight: "600",
      fontSize: 30,
      paddingBottom: 20,
      margin: "auto"
    }
  });
  