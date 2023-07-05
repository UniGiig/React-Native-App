import { useContext, useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native"
import { SetStateContext, StateContext } from "../../../StateContext";
import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { db } from "../../../firebase";
import JobPost from "../../components/JobPost";

export default function ClientHomeScreen({ navigation }) {
    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const [jobs, setJobs] = useState([])

    useEffect(() => {
        tmp = async () => {
            const collectionRef = collection(db, 'jobs');
            const q = query(collectionRef, where('client', '==', state.ref), orderBy('date', 'desc'));
            const d = await getDocs(q)
            final = d.docs.map(async data => {
                const req = await getDocs(collection(db, 'jobs', data.id, 'students'))
                return {
                    ...data.data(),
                    id: data.id,
                    applicants: req.size,
                    expired: true
                }
            })
            final = await Promise.all(final)
            setJobs(final)
        }
        tmp()
    }, []);

    return (
        <FlatList 
            ListHeaderComponent={<Header/>}
            data={jobs}
            keyExtractor={job => job.id}
            style={styles.container}
            contentContainerStyle={styles.contentContainerStyle}
            renderItem={({item}) => <JobPost navigation={navigation} item={item} />}
        />
    )
}

function Header() {
    return (
        <>
            <Text style={{ fontSize: 20, paddingBottom: 30 }}>Future Searchbar - Algolia API</Text>
            <Text
                onPress={() => alert('This is the "Jobs" screen.')}
                style={[{ fontSize: 30, fontWeight: 'bold', paddingBottom: 20 }]}
            >Post a Job</Text>

            <Text style={StyleSheet.compose(styles.text, styles.paddingbott)} >
                Jobs that you have posted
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
    contentContainerStyle: {
        alignItems: 'center'
    }
})
