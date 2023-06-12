import { StyleSheet, Text } from 'react-native';
import Button from '../../components/Button';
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
                        setState({
                            ...state,
                            user: null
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