import { StyleSheet, Text } from 'react-native';
import * as WebBrowser from 'expo-web-browser'

export default function HomeScreen() {
    WebBrowser.maybeCompleteAuthSession();

    return (
        <>
            <Text>
                Hello! You have succesfully logged in.
                HomeScreen
            </Text>
        </>
    )
}

const styles = StyleSheet.create({

})