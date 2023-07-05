import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import Button from '../../components/Button'
import { useContext, useState } from 'react';
import { SetStateContext, StateContext } from '../../../StateContext';
import { SharedStyles } from '../SharedStyles';
import { doc } from 'firebase/firestore';
import { db } from '../../../firebase';


export default function AuthScreen({ navigation }) {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const [error, setError] = useState('')


    return (
        <View style={styles.view}>
            <StatusBar style="auto" />
            <Image source={require("../../../assets/app_logo.png")} style={styles.image} />
            <View>
                <Text error={SharedStyles.error_txt}>
                    {error ? error : ''}
                </Text>
            </View>
            <View>
                <Button title="Register" onPress={() => { navigation.navigate("Register") }} style={styles.register_button} />
                <Button title="Log in" onPress={() => { navigation.navigate("Login") }} style={styles.signin_button} />
                {/* TODO: Remove before depolyment */}
                <Button title="Dev Login" onPress={() => { setState({ ...state, stage: 1, ref: doc(db, "students/6pBenlP4n91RCCsCflD1") }) }} style={styles.signin_button} />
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
    }
});
