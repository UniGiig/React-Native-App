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
import { StateContext, SetStateContext } from '../../../StateContext';
import { collection, getDoc, getDocs, orderBy, query } from 'firebase/firestore';
import { useContext, useEffect, useState } from 'react';
import { db } from '../../../firebase';
import { AntDesign, FontAwesome, Ionicons } from '@expo/vector-icons';
import Job from '../../components/Job';

export default function StudentHomeScreen({ navigation }) {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)
    const [jobs, setJobs] = useState([])

    const [currentUser, setCurrentUser] = useState({})

    useEffect(() => {
        tmp = async () => {
            const collectionRef = collection(db, 'jobs');
            const q = query(collectionRef, orderBy('date', 'desc'));
            const d = await getDocs(q)
            final = d.docs.map(data => {
                // console.log(data);
                return {
                    ...data.data(),
                    id: data.id
                }
            })
            // console.log(final);
            // console.log(final[0].date);
            setJobs(final)

            // HACK: Needs full testing
            const doc = await getDoc(state.ref)
            setCurrentUser(doc)
        }
        tmp()
    }, []);

    return (
        // <ScrollView contentContainerStyle={styles.container}>
        //     <Header />
        //     {jobs.map((item, index) => <Job navigation={navigation} key={index} item={item} />)}
        // </ScrollView>
        <FlatList
            ListHeaderComponent={<Header />}
            data={jobs}
            renderItem={({item}) => <Job navigation={navigation} item={item} />}
            keyExtractor={job => job.id}
            style={styles.container}
            contentContainerStyle={styles.conatiner}
        />
    );
}

function Header() {
    return (
        <>
            <Text style={{ fontSize: 20, paddingBottom: 30 }}>Future Searchbar - Algolia API</Text>
            <Text
                onPress={() => alert('This is the "Jobs" screen.')}
                style={[{ fontSize: 30, fontWeight: 'bold', paddingBottom: 20 }]}
            >Jobs you might like</Text>

            <Text style={StyleSheet.compose(styles.text, styles.paddingbott)} >
                Browse jobs that match your experience to a client's hiring preferences. Ordered by most relevant
            </Text>
        </>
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
    container: { 
        flexGrow: 1,
    },
    conatiner: {
        alignItems: 'center'
    }
})
