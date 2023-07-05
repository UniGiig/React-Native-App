import { StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import { SetStateContext, StateContext } from '../../StateContext';
import { useContext } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';

export default function SettingsScreen() {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    return (
        <>
            <Text>
                Hello! You have succesfully logged in.
                SettingsScreen
            </Text>
            <Button 
                onPress={() => {
                    signOut(auth).then(() => {
                        // The only reason I am leaving the ...state, is to stop the code from breakinga s new updates are added
                        setState({
                            ...state,
                            user: null,
                            stage: 0,
                            role: '',
                            ref: null
                        })
                    })
                }}
                title="Log out"
            />
        </>
    )
}

const styles = StyleSheet.create({
})