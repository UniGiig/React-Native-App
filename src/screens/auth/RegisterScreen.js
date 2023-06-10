import { StyleSheet, Text, TextInput, View } from 'react-native';
import { SetStateContext, StateContext } from '../../../StateContext';
import { useContext, useState } from 'react';
import Button from '../../../components/Button';
import { SharedStyles } from '../SharedStyles';
import { doc, getDocs, setDoc, query, collection, where, addDoc } from 'firebase/firestore';
import { setUserProperties } from 'firebase/analytics';
import { db, auth } from '../../../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth/react-native';
import { SelectList } from 'react-native-dropdown-select-list';
import * as ImagePicker from 'expo-image-picker';

export default function RegisterScreen() {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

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

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [zipcode, setZipcode] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    // Dropdown
    const [selected, setSelected] = useState("");
    const dropdownData = [
        {key: 1, value: "High School"},
        {key: 2, value: "College"}
    ]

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
            <View style={styles.name}>
                <TextInput style={styles.first_name} placeholder='First name' text={firstName} onChangeText={setFirstName} />
                <TextInput style={styles.last_name} placeholder='Last name' text={lastName} onChangeText={setLastName} />
            </View>
            <SelectList 
                setSelected={setSelected}
                data={dropdownData}
                save="value"
            />
            <TextInput style={styles.email} placeholder='Email' text={email} onChangeText={setEmail} />
            <TextInput 
                placeholder="Password"
                style={styles.password}
                onChangeText={setPassword}
                text={password}
                secureTextEntry={true}
            />
            <Button 
                onPress={()=>{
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
                    }}
                title="Register"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    name: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 10
    },
    first_name: {
        width: "50%",
        padding: 3
    },
    last_name: {
        width: "50%",
        padding: 3
    },
    zipcode: {
        padding: 3
    },
    email: {
        padding: 3,
        marginTop: 10
    },
    password: {
        padding: 3
    },
    text: {
      fontWeight: "600",
      fontSize: 30,
      paddingBottom: 20,
      margin: "auto"
    }
  });
  