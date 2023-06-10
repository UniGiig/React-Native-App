import { StyleSheet, Text, TextInput, View } from 'react-native';
import Button from '../../../components/Button';
import { SetStateContext, StateContext } from '../../../StateContext';
import { useContext, useState } from 'react';
import { SharedStyles } from '../SharedStyles';
import { db, auth } from '../../../firebase';
// import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth/react-native";
import { setUserProperties } from 'firebase/analytics';

export default function LoginScreen() {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [error, setError] = useState(null)

    const errors = {
        credentials: "Incorrect Email or Password",
        server: "Error 500: Internal Server Error. \n Please report this to the owner of the site"
    }

    return (
        <View style={SharedStyles.signin_content}>
            <Text style={SharedStyles.signin_header}>Please Login to your Account</Text>
            <View>
                <Text error={SharedStyles.error_txt}>
                    { error ? error : ''}
                </Text>
            </View>
            <TextInput 
                placeholder="Email"
                style={styles.username_text}
                onChangeText={setEmail}
                text={email}
            />
            <TextInput 
                placeholder="Password"
                style={styles.username_text}
                onChangeText={setPassword}
                text={password}
                secureTextEntry={true}
            />
            <Button 
                onPress={()=>{
                    signInWithEmailAndPassword(auth, email, password)
                    .then(userCredential => {
                        // Ideally, our databases will be in sync with this
                        setState({
                            ...state,
                            user: userCredential.user
                        })
                    }).catch(e=>{
                        setError(e.message)
                    })
                }}
                title="Log in"
            />
        </View>
    );
}

const styles = StyleSheet.create({
  username_text: {
    backgroundColor: "cornflowerblue",
    padding: 10,
    margin: 10,
    borderRadius: 8
  },
  password_text: {

  },
});
