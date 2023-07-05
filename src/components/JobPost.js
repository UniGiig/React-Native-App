import { useContext } from "react"
import { SetStateContext, StateContext } from "../../StateContext"
import { SharedStyles } from "../screens/SharedStyles"
import { Text, View, StyleSheet, Pressable } from "react-native"
import { AntDesign, Ionicons, EvilIcons } from "@expo/vector-icons"
import Button from "./Button"

export default function Job(props) {
    const {item, navigation} = props

    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    return (
        <View style={styles.jobs_container}>
            <View>
                <Pressable onPress={() => {

                }}>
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
                </Pressable>
                {item.applicants>=1 && (
                    <Text onPress={()=>{
                        setState({
                            ...state,
                            tmpData: item
                        })
                        navigation.navigate('Applicants Screen')
                    }}>{item.applicants +(item.applicants == 1 ? " person has" : " people have") + " applied"}</Text>
                )}
            </View>
            <View style={StyleSheet.compose(SharedStyles.flexbox, styles.buttons)}>
                {item.expired && <AntDesign style={styles.button} name="retweet" size={24} color="black" />}
                <AntDesign style={styles.button} name="edit" size={25} color="black" />
                <EvilIcons style={styles.button} name="trash" size={30} color="black" />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    text: {
        fontSize: 15
    },
    options: {
        fontWeight: '500',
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
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    button: {
        // width: "11%",
        paddingRight: 0
    },
    buttons: {
        justifyContent: 'flex-end',
    }
})
