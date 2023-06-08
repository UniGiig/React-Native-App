import { StyleSheet, Text, TextInput, View } from 'react-native';
import { SetStateContext, StateContext } from '../../StateContext';
import { useContext, useState } from 'react';
import Button from '../../components/Button';
import { SharedStyles } from '../SharedStyles';
import { doc, getDocs, setDoc, query, collection, where, addDoc } from 'firebase/firestore';
import { setUserProperties } from 'firebase/analytics';
import { db, auth } from '../../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';

export default function RegisterScreen() {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [error, setError] = useState(null)

    const errors = {
        username_used: "This Username is already taken"
    }

    return (
        <View style={SharedStyles.signin_content}>
            <Text style={SharedStyles.signin_header}>Register to create an account</Text>
            <View>
                <Text error={SharedStyles.error_txt}>
                    { error ? error : ''}
                </Text>
            </View>
            <View style={styles.name}>
                <TextInput style={styles.first_name} placeholder='First name' text={firstName} onChangeText={setFirstName} />
                <TextInput style={styles.last_name} placeholder='Last name' text={lastName} onChangeText={setLastName} />
            </View>
            <TextInput style={styles.email} placeholder='Email' text={email} onChangeText={setEmail} />
            <TextInput 
                placeholder="Password"
                style={styles.username_text}
                onChangeText={setPassword}
                text={password}
            />
            <Button 
                onPress={()=>{
                        createUserWithEmailAndPassword(auth, email, password)
                        .then(userCredential => {
                            setState({
                                ...state,
                                user: userCredential.user
                            })
                        }).catch(e=>{
                            setError(e.message)
                        })
                    }}
                title="Register"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    name: {
        flexDirection: 'row',
        flexWrap: 'wrap'
    },
    first_name: {
        width: "50%"
    },
    last_name: {
        width: "50%"
    },
    email: {
        
    },
    text: {
      fontWeight: "600",
      fontSize: 30,
      paddingBottom: 20,
      margin: "auto"
    }
  });
  