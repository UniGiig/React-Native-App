import { StyleSheet, Text } from 'react-native';
import Button from '../../components/Button';
import { SetStateContext, StateContext } from '../../StateContext';
import { useContext } from 'react';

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
                    setState({
                        ...state,
                        user: null
                    })
                }}
            />
        </>
    )
}

const styles = StyleSheet.create({

})