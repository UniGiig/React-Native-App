import { View, Text, Alert, StyleSheet } from "react-native"
import { SharedStyles } from "../screens/SharedStyles"

export default function JobPost() {
    return (
        <View style={styles.jobs_container} key={index}>
            <Text style={styles.options}>{item.title}</Text>
            <Text style={styles.options}>{item.date}</Text>
            <Text style={styles.options}>{item.time}</Text>
            <Text style={styles.options}>{item.price}</Text>
            <Text style={styles.options}>📍 {item.location}</Text>
            {/* <Text style={styles.options}>✔️Payment verified: {item.spent} spent</Text> */}
            <Text style={styles.text}>{item.description}</Text>
            <View style={SharedStyles.flexbox}>
                <Text onPress={async () => {
                    const doc = await getDoc(state.ref)
                    if (doc.data().setup) {
                        navigation.navigate('Review')
                    } else {
                        navigation.navigate("Set Up 1")
                    }
                }} style={styles.text}>✅</Text>
                <Text onPress={() => Alert.alert('Youve declined')} style={styles.text}>❌</Text>
                <Text onPress={() => Alert.alert('Chat')}>💬</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    text: {
        fontSize: 15
    },
    options: {
        fontWeight: 'bold',
        fontStyle: 'italic',
        fontSize: 15
    },
    paddingbott: {
        paddingBottom: 20
    },
    jobs_container: {
        borderWidth: 1,
        marginBottom: 18,

        padding: 5,
        borderColor: 'grey',
        borderRadius: 5,
        // maxWidth: "80%"
        width: "80%"
    }
})
