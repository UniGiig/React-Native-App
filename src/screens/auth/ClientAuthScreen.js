import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';
import Button from '../../components/Button'
import { useContext } from 'react';
import { SetStateContext, StateContext } from '../../../StateContext';
import { doc } from 'firebase/firestore';
import { db } from '../../../firebase';

// TODO: Create a good method for signing in the client and evaluate usefullness of Firebase auth API vs. other options
export default function AuthScreen({navigation}) {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

  return (
    <View style={styles.view}>
        <StatusBar style="auto" />
        <Image source={require("../../../assets/app_logo.png")} style={styles.image} />
        <View>
            <Button 
                title="Start"
                onPress={()=>{
                    navigation.navigate('Phone Number')
                }}
                style={styles.google_button} />
            <Button title="Dev Login" onPress={() => { setState({ ...state, stage: 2, ref: doc(db, "clients/NnO7qsUXpgDP0mFQP6Y7") }) }} style={styles.signin_button} />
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
