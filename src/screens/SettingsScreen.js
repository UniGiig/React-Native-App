import { StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/reducers/authReducer';

export default function SettingsScreen() {
    const dispatch = useDispatch()

    return (
        <>
            <Text>
                Hello! You have succesfully logged in.
                SettingsScreen
            </Text>
            <Button 
                onPress={() => {
                    dispatch(logout())
                }}
                title="Log out"
            />
        </>
    )
}

const styles = StyleSheet.create({
})