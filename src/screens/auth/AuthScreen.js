import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import Button from '../../../components/Button'
import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth/react-native';
import { auth } from '../../../firebase';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';

WebBrowser.maybeCompleteAuthSession();


export default function AuthScreen({navigation}) {
    
    const [request, response, promptAsync] = Google.useAuthRequest({
        androidClientId: '901463129344-jn6souv01n1mvpf97sajl8sjvrr5sr6v.apps.googleusercontent.com',
        iosClientId: '901463129344-lj2ni6dn8ijmcv9vdtvpvcdul6btr1sb.apps.googleusercontent.com',
        webClientId: '901463129344-o54q4s77n5gutsc9jfj2gcfpt1ofl045.apps.googleusercontent.com',
        expoClientId: '901463129344-k7h3dgi53vcmd7ik58a3cu1mvksrhgku.apps.googleusercontent.com'
      });

  return (
    <View style={styles.view}>
        <StatusBar style="auto" />
        <Image source={require("../../../assets/app_logo.png")} style={styles.image} />
        <View>
            <Button title="Register" onPress={()=>{navigation.navigate("Register")}} style={styles.register_button}/>
            <Button 
                title={<> 
                        <Image source={require("../../../assets/google2.png")} style={styles.google_image} /> 
                        Continue with Google
                    </>}
                onPress={()=>{
                    /*const provider = new GoogleAuthProvider();
                    console.log(provider)
                    signInWithPopup(auth, provider)
                        .then(result => {
                            const credential = GoogleAuthProvider.credentialFromResult();
                            const token = credential.accessToken;
                            const user = result.user;
                        })*/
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
