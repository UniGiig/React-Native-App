import { useContext, useState } from "react"
import { StyleSheet, Text, TextInput, View, Image, Pressable } from "react-native"
import Button from "../../components/Button"
import Checkbox from 'expo-checkbox';
import { categories } from "../../../staticData";
import { SharedStyles, buttonStyles } from "../SharedStyles";
import { SetStateContext, StateContext } from "../../../StateContext";
import { updateDoc } from "firebase/firestore";
// import { Image } from 'expo-image';

export default function SignUp1Screen({ navigation }) {
    const [items, setItems] = useState([])

    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    return (
        <View style={styles.content}>
            <Text style={styles.heading}>
                Last Step
            </Text>
            <Text>
                We're almost there
            </Text>
            <Text>Please choose your jobs</Text>
            <View style={styles.job_checkbox_container}>
                {categories.map((item, index) => {
                    return (
                    <Pressable style={items.includes(item.name) ? styles.active_job_checkbox : styles.job_checkbox} key={index} onPress={() => {
                        value = items.includes(item.name)
                        item_delete=items.slice()
                        item_delete.splice(items.indexOf(item.name), 1)
                        setItems(!value ? [...items, item.name] : item_delete)
                    }}>
                        <Text style={styles.job_text}>{item.name}</Text>
                        <Image source={item.img} />
                    </Pressable>)
                })}
            </View>
            <Button onPress={async () => {
                // TODO: Setup
                console.log('b');
                console.log(items);
                tmp = {
                    categories: items
                }
                ref = state.ref
                console.log(ref);
                console.log('d')
                await updateDoc(ref, tmp)
                console.log('c');
                setState({
                    ...state,
                    stage: 1
                })
                console.log('a');
            }} 
            style={StyleSheet.create({
                button: StyleSheet.compose(buttonStyles.button, styles.button),
                text: buttonStyles.text
            })}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    content: {
        margin: "2%",
        alignItems: "center",
        justifyContent: "space-between"
    },
    checkbox_container: {
        display: "flex",
        flexDirection: 'row',
        flexWrap: "nowrap",
        margin: "1%"
    },
    checkbox: {
        borderRadius: 10
    },
    checkbox_text: {
        marginLeft: "2%"
    },
    heading: {
        fontWeight: "500",
        fontSize: 30
    },
    name: {
        borderColor: 'gray',
        borderWidth: 1,
        padding: '5%'
    },
    job_checkbox: {
        flexDirection: 'row',
        width: '50%'
    },
    active_job_checkbox: {
        flexDirection: 'row',
        width: "50%",
        backgroundColor: 'orange'
    },
    job_checkbox_container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        width: "70%",
        justifyContent: 'space-between',
        marginLeft: "10%"
    },
    job_text: {
        margin: "3%"
    },
    button: {
        marginLeft: '0%'
    }
})