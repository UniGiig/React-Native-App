import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import Button from '../../components/Button'
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth/react-native';
import { auth, db } from '../../../firebase';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { useContext, useEffect, useState } from 'react';
import { collection, doc, getDocs, query, setDoc, updateDoc, where } from 'firebase/firestore';
import { SetStateContext, StateContext } from '../../../StateContext';
import { SharedStyles } from '../SharedStyles';

WebBrowser.maybeCompleteAuthSession();


export default function AuthScreen({navigation}) {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const [error, setError] = useState('')
    
    const [request, response, promptAsync] = Google.useAuthRequest({
        androidClientId: '901463129344-jn6souv01n1mvpf97sajl8sjvrr5sr6v.apps.googleusercontent.com',
        iosClientId: '901463129344-lj2ni6dn8ijmcv9vdtvpvcdul6btr1sb.apps.googleusercontent.com',
        webClientId: '901463129344-o54q4s77n5gutsc9jfj2gcfpt1ofl045.apps.googleusercontent.com',
        expoClientId: '901463129344-k7h3dgi53vcmd7ik58a3cu1mvksrhgku.apps.googleusercontent.com',
    });

    useEffect(() => {
        if (response && response.type == 'success') {
            console.log(response)
            getUserInfo(response.authentication.accessToken, response.authentication.idToken)
        } else if (response) {
            setError("The OAuth was unable to complete. Please try again.")
            console.log(response.type)
        }
    }, [response])

    const getUserInfo = async (token, idToken) => {
        try {
            const response = await fetch(
                "https://www.googleapis.com/userinfo/v2/me",
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
    
            const user = await response.json();
            console.log(user)
            const auth_user = await signInWithCredential(auth, GoogleAuthProvider.credential(idToken, token))
            const currentUser = await getDocs(query(collection(db, "users"), where("email", "==", auth_user.user.email)))
            // If it's more, panic
            setState({
                ...state,
                user: auth_user.user
            })
            if (!(currentUser.empty) && 
            (currentUser.docs[0].id == auth_user.user.uid) && 
            (currentUser.docs[0].data().verified)) {
                setState({
                    ...state,
                    stage: 1
                })
            } else {
                console.log(currentUser.empty)
                console.log(currentUser.docs[0].id == auth_user.user.uid)
                console.log(currentUser.docs[0].data())

                await setDoc(doc(db, "users", auth_user.user.uid), {
                    email: user.email,
                    firstName: user.given_name,
                    lastName: user.family_name,
                    photoURL: user.picture,
                });
                
                navigation.navigate("Phone Number")
            }
        } catch (error) {
            // Add your own error handler here
            setError("Something went wrong and we are unable to process you right now. Try again in a few minutes")
            throw error
        }
      };

  return (
    <View style={styles.view}>
        <StatusBar style="auto" />
        <Image source={require("../../../assets/app_logo.png")} style={styles.image} />
        <View>
            <Text error={SharedStyles.error_txt}>
                { error ? error : ''}
            </Text>
        </View>
        <View>
            <Button title="Register" onPress={()=>{navigation.navigate("Register")}} style={styles.register_button}/>
            <Button 
                title={<> 
                        <Image source={require("../../../assets/google2.png")} style={styles.google_image} /> 
                        Continue with Google
                    </>}
                onPress={()=>{
                    promptAsync()
                }} 
                style={styles.google_button} />
            <Button title="Log in" onPress={()=>{navigation.navigate("Login")}} style={styles.signin_button}/>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
    view: {
        width: "90%",
        marginLeft: "5%"
    },
    image: {
        width: 100,
        height: 100,
        marginLeft: "auto",
        marginRight: "auto",
        marginTop: "5%",
        marginBottom: "15%"
    },
    title: {
        fontWeight: "500",
        fontSize: 50
    },
    register_button: {
        button: {
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 12,
            paddingHorizontal: 32,
            borderRadius: 40,
            elevation: 3,
            backgroundColor: '#3383ff',
            marginVertical: 8
        },
        text: {
            fontSize: 16,
            lineHeight: 21,
            fontWeight: 'bold',
            letterSpacing: 0.25,
            color: 'white',
        }
    },
    signin_button: {
        button: {
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 12,
            paddingHorizontal: 32,
            borderRadius: 40,
            marginBottom: 8,
            // Limit login button area, worse UX, if it spans extra space
            width: "40%",
            marginLeft: "30%"
        },
        text: {
            fontSize: 16,
            lineHeight: 21,
            fontWeight: 'bold',
            letterSpacing: 0.25,
            color: 'black',
        }
    },
    google_button: {
        button: {
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 12,
            paddingHorizontal: 32,
            borderRadius: 40,
            marginVertical: 8,
            borderWidth: 1
        },
        text: {
            fontSize: 16,
            lineHeight: 21,
            fontWeight: 'bold',
            letterSpacing: 0.25,
            color: 'black',
        }
    },
    google_image: {
        width: 25,
        height: 25
    }
});
