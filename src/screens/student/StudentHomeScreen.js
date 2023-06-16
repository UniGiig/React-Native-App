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
import { data } from '../../../staticData';
import { SharedStyles } from '../SharedStyles';
import { StateContext } from '../../../StateContext';
import { collection, getDoc, getDocs, orderBy, query } from 'firebase/firestore';
import { useContext, useEffect, useState } from 'react';
import JobPost from '../../components/JobPost';
import { db } from '../../../firebase';

export default function StudentHomeScreen({ navigation }) {
    const state = useContext(StateContext)
    const [jobs, setJobs] = useState([])

    const [currentUser, setCurrentUser] = useState({})

    useEffect(() => {
        tmp = async () => {
            const collectionRef = collection(db, 'jobs');
            const q = query(collectionRef, orderBy('date', 'desc'));
            const d = await getDocs(q)
            final = d.docs.map(data => {
                console.log(data);
                return {
                    ...data.data(),
                    id: data.id
                }
            })
            console.log(final);
            console.log(final[0].date);
            setJobs(final)

            // HACK: Needs full testing
            const doc = await getDoc(state.ref)
            setCurrentUser(doc)
        }
        tmp()
    }, []);

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 20, paddingBottom: 30 }}>Future Searchbar - Algolia API</Text>
            <Text
                onPress={() => alert('This is the "Jobs" screen.')}
                style={[{ fontSize: 30, fontWeight: 'bold', paddingBottom: 20 }]}
            >Jobs you might like</Text>

            <Text style={StyleSheet.compose(styles.text, styles.paddingbott)} >Browse jobs that match your experience to a client's hiring preferences. Ordered by most relevant</Text>

            {jobs.map((item, index) => {
                return (
                <View style={styles.jobs_container} key={index}>
                    <Text style={styles.options}>{item.title}</Text>
                    <Text style={styles.options}>{item.date.toDate().toLocaleDateString()}</Text>
                    <Text style={styles.options}>{item.date.toDate().toLocaleTimeString()}</Text>
                    <Text style={styles.options}>${item.price}</Text>
                    <Text style={styles.options}>📍 {item.location}</Text>
                    {/* <Text style={styles.options}>✔️Payment verified: {item.spent} spent</Text> */}
                    <Text style={styles.text}>{item.description}</Text>
                    <View style={SharedStyles.flexbox}>
                        <Text onPress={async () => {
                            const doc = await getDoc(state.ref)
                            if (doc.data().setup) {
                                navigation.navigate('Review')
                            } else {
                                navigation.navigate("Set Up 1", {
                                    destination: "Review"
                                })
                            }
                        }} style={styles.text}>✅</Text>
                        <Text style={styles.text}>❌</Text>
                        <Text onPress={async () => {
                            const doc = await getDoc(state.ref)
                            if (doc.data().setup) {
                                navigation.navigate('Inbox Stack', {
                                    params: {
                                        location: `/jobs/${item.id}/students/${currentUser.id}/chat`,
                                    },
                                    screen: 'Chat',
                                    initial: true,
                                })
                            } else {
                                navigation.navigate("Set Up 1", {
                                    destination: "Chat"
                                })
                            }
                        }}>💬</Text>
                    </View>
                </View>)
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
        borderRadius: 5,
        // maxWidth: "80%"
        width: "80%"
    }
})
