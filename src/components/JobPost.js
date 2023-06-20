import { useContext } from "react"
import { SetStateContext, StateContext } from "../../StateContext"
import { SharedStyles } from "../screens/SharedStyles"
import { Text, View, StyleSheet } from "react-native"
import { AntDesign, Ionicons, EvilIcons } from "@expo/vector-icons"
import Button from "./Button"

export default function Job(props) {
    const {item, navigation} = props

    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    return (
        <View style={styles.jobs_container}>
            <View style={StyleSheet.compose(SharedStyles.flexbox, styles.buttons)}>
                <Button style={styles.button} title="View" />
                {/* <Button style={styles.button} title="Delete" /> */}
                <Button style={styles.button} title="Repost" />
                <Button style={styles.button} title="Edit" />
                <EvilIcons name="trash" size={30} color="black" />
            </View>
            <Text style={styles.options}>{item.title}</Text>
            <View style={SharedStyles.flexbox}>
                <AntDesign name="pushpino" size={15} color="red" />
                <Text style={styles.options}>{" "}{item.location}</Text>
            </View>
            <View style={SharedStyles.flexbox}>
                <Text style={styles.options}>{item.date.toDate().toLocaleDateString()} </Text> 
                <Text style={styles.options}>{item.date.toDate().toLocaleTimeString()}</Text>
            </View>
            <Text style={styles.options}>${item.price}</Text>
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
        minWidth: "80%",
    },
    button: {
        button: {
            width: "22%",
            borderRadius: 10,
            borderWidth: 2,
            alignItems: 'center'
        }
    },
    buttons: {
        justifyContent: 'space-between'
    }
})
