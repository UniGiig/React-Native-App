import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import Button from '../../components/Button'
// import * as Google from 'expo-auth-session/providers/google'

export default function AuthScreen({navigation}) {
    /*
    const [request, response, promptAsync] = Google.useAuthRequest({
        androidClientId: 'GOOGLE_GUID.apps.googleusercontent.com',
        iosClientId: 'GOOGLE_GUID.apps.googleusercontent.com',
      });*/

  return (
    <View style={styles.view}>
        <StatusBar style="auto" />
        <Image source={require("../../assets/app_logo.png")} style={styles.image} />
        <View>
            <Button title="Register" onPress={()=>{navigation.navigate("Register")}} style={styles.register_button}/>
            <Button 
                title={<> 
                        <Image source={require("../../assets/google2.png")} style={styles.google_image} /> 
                        Continue with Google
                    </>}
                onPress={()=>{}} 
                style={styles.google_button} />
            <Button title="Log in" onPress={()=>{navigation.navigate("Login")}} style={styles.signin_button}/>
            {/*<Button 
                title="Google"
                onPress={()=>{
                    promptAsync()
                }}
            />*/}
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
            borderRadius: 4,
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
            borderRadius: 4,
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
            borderRadius: 4,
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
