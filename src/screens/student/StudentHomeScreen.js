import {
    View,
    Text,
    Alert,
    Button,
    FlatList,
    Platform,
    ScrollView,
    StatusBar,
    Switch,
    TouchableWithoutFeedback,
    Pressable,
    StyleSheet
} from 'react-native';

const data = [
    {
        date: "Thursday June 2",
        time: "3 hours",
        price: "$200",
        location: "Pleasanton, California",
        spent: "$200",
        description: "This is a long term position"
    },
    {
        date: "Thursday, June 15, 2023<",
        time: "5 hours",
        price: "$300",
        location: "Pleasanton, California",
        spent: "$300",
        description: "This is a long term position"
    },
    {
        date: "Thursday, June 17, 2023<",
        time: "9 hours",
        price: "$400",
        location: "Pleasanton, California",
        spent: "$400",
        description: "This is a long term position"
    },
    {
        date: "Thursday, June 20, 2023<",
        time: "7 hours",
        price: "$500",
        location: "Pleasanton, California",
        spent: "$200",
        description: "This is a long term position"
    }
]

export default function StudentHomeScreen({ navigation }) {
    return (
        <ScrollView contentContainerStyle={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 20, paddingBottom: 30 }}>Future Searchbar - Algolia API</Text>
            <Text
                onPress={() => alert('This is the "Jobs" screen.')}
                style={[{ fontSize: 30, fontWeight: 'bold', paddingBottom: 20 }]}
            >Jobs you might like</Text>
            <View style={{ flexDirection: 'row', alignItems: 'right', justifyContent: 'center' }}>
                <Text
                    onPress={() => Alert.alert('You\'ve applied')}
                    style={{ fontSize: 50, textAlign: 'right' }}>✅</Text>
                <Text
                    onPress={() => Alert.alert('You\'ve declined')}
                    style={{ fontSize: 50, textAlign: 'left' }}>❌</Text>
            </View>
            <Pressable onPress={() => Alert.alert('Chat')}
                style={{ fontSize: 30, paddingTop: 20, paddingBottom: 20 }}>💬</Pressable>

            <Text style={StyleSheet.compose(styles.text, styles.paddingbott)} >Browse jobs that match your experience to a client's hiring preferences. Ordered by most relevant</Text>

            {data.map((item, index) => {
                return (
                    <View style={styles.jobs_container} key={index}>
                        <Text style={styles.options}>{item.date}</Text>
                        <Text style={styles.options}>{item.time}</Text>
                        <Text style={styles.options}>{item.price}</Text>
                        <Text style={styles.options}>📍 {item.location}</Text>
                        <Text style={styles.options}>✔️Payment verified: {item.spent} spent</Text>
                        <Text style={styles.text}>{item.description}</Text>
                    </View>
                )
            })}
        </ScrollView>

    );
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
        borderRadius: 5
    }
})