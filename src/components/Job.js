import { useContext } from "react"
import { SetStateContext, StateContext } from "../../StateContext"
import { SharedStyles } from "../screens/SharedStyles"
import { Text, View, StyleSheet } from "react-native"
import { AntDesign, Ionicons } from "@expo/vector-icons"
import { getDoc } from "firebase/firestore"

export default function Job(props) {
    const {item, navigation} = props

    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    return (
        <View style={styles.jobs_container}>
            <Text style={styles.options}>{item.title}</Text>
            <Text style={styles.options}>{item.date.toDate().toLocaleDateString()}</Text>
            <Text style={styles.options}>{item.date.toDate().toLocaleTimeString()}</Text>
            <Text style={styles.options}>${item.price}</Text>
            <View style={SharedStyles.flexbox}>
                <AntDesign name="pushpino" size={15} color="red" />
                <Text style={styles.options}>{" "}{item.location}</Text>
            </View>
            {/* <Text style={styles.options}>✔️Payment verified: {item.spent} spent</Text> */}
            <Text style={styles.text}>{item.description}</Text>
            <View style={SharedStyles.flexbox}>
                <Text onPress={async () => {
                    const doc = await getDoc(state.ref)
                    setState({
                        ...state,
                        tmpData: item,
                        destinationProps: {
                            destination: "Review"
                        }
                    })
                    if (doc.data().setup) {
                        navigation.navigate('Review')
                    } else {
                        navigation.navigate("Set Up 1")
                    }
                }} style={styles.text}><AntDesign name="checkcircle" size={24} color="green" /></Text>
                {/* <Text style={styles.text} onPress={() => {
                            item_delete=jobs.slice()
                            item_delete.splice(jobs.indexOf(item), 1)
                            setJobs(item_delete)
                        }}>❌</Text> */}
                <Text onPress={async () => {
                    const doc = await getDoc(state.ref)
                    console.log(state);
                    setState({
                        ...state,
                        tmpData: `/jobs/${item.id}/students/${doc.id}/chat`,
                        destinationProps: {
                            screen: 'Chat',
                            initial: false,
                            destination: "Inbox Stack"
                        }
                    })
                    console.log(doc.data().setup);
                    if (doc.data().setup) {
                        navigation.navigate('Inbox Stack', {
                            screen: 'Chat',
                            initial: false,
                        })
                    } else {
                        navigation.navigate("Set Up 1")
                    }
                }}><Ionicons name="chatbox-ellipses-outline" size={25} color="black" /></Text>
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
        // width: '100%',
        minWidth: "80%"
    }
})
