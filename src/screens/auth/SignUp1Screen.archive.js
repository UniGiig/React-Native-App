import { useContext, useState } from "react"
import { StyleSheet, Text, TextInput, View } from "react-native"
import Button from "../../components/Button"
import Checkbox from 'expo-checkbox';
import { categories } from "../../../staticData";
import { SharedStyles, buttonStyles } from "../SharedStyles";
import { SetStateContext, StateContext } from "../../../StateContext";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebase";

export default function SignUp1Screen({ navigation }) {
    const [description, setDescription] = useState()
    const [items, setItems] = useState([])

    const [available, setAvailable] = useState(true)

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
                    <View style={styles.job_checkbox} key={index}>
                        <Checkbox value={items.includes(item)} onValueChange={value => {
                            item_delete=items.slice()
                            item_delete.splice(items.indexOf(item), 1)
                            setItems(value ? [...items, item] : item_delete)
                        }} />
                        <Text style={styles.job_text}>{item}</Text>
                    </View>)
                })}
            </View>
            <View>
                <Text style={styles.heading}>Why should someone decide to hire you? </Text>
                <TextInput 
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Enter a resume here"
                />
            </View>
            <View style={styles.checkbox_container}>
                <Checkbox
                    value={!available}
                    onValueChange={() => {
                        setAvailable(false)
                    }}
                    style={styles.checkbox}
                />
                <Text style={styles.checkbox_text}>
                    Not Available
                </Text>
            </View>
            <View style={styles.checkbox_container}>
                <Checkbox
                    value={available}
                    onValueChange={() => {
                        setAvailable(true)
                    }}
                    style={styles.checkbox}
                />
                <Text style={styles.checkbox_text}>
                    Available
                </Text>
            </View>
            <Button onPress={async () => {
                // TODO: Setup
                await updateDoc(state.ref, {
                    categories: items,
                    description,
                    available
                })
                setState({
                    ...state,
                    stage: 1
                })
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