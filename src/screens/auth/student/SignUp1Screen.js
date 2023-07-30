import { useContext, useState } from "react"
import { StyleSheet, Text, TextInput, View, Image, Pressable, KeyboardAvoidingView } from "react-native"
import Button from "../../../components/Button"
import Checkbox from 'expo-checkbox';
import { categories } from "../../../../staticData";
import { SharedStyles, buttonStyles } from "../../SharedStyles";
import { SetStateContext, StateContext } from "../../../../StateContext";
import JobSelect from "../../../components/JobSelect";
import { useDispatch } from "react-redux";
import { apiPostRequest } from "../../../redux/reducers/otpDataReducer";
import { endpoints } from "../../../api_services/endpoints";
import { login } from "../../../redux/reducers/authReducer";
// import { Image } from 'expo-image';

export default function SignUp1Screen({ navigation }) {
    const [items, setItems] = useState([])

    const state = useContext(StateContext)
    const setState = useContext(SetStateContext)

    const dispatch = useDispatch()

    return (
        <KeyboardAvoidingView behavior="padding" enabled style={styles.content}>
            <Text style={styles.heading}>
                Last Step
            </Text>
            <Text>
                We're almost there
            </Text>
            <Text>Please choose your jobs</Text>
            <JobSelect categories={categories} items={items} setItems={setItems} />
            <Button onPress={async () => {
                // TODO: Setup
                console.log('b');
                console.log(items);
                tmp = {
                    categories: items
                }
                dispatch(apiPostRequest({
                    endPoint: endpoints.studentSignupFinish,
                    data: {
                        categories: items
                    },
                    action: login({ isClient: false })
                }))
            }} 
            style={StyleSheet.create({
                button: StyleSheet.compose(buttonStyles.button, styles.button),
                text: buttonStyles.text
            })}
            />
        </KeyboardAvoidingView>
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
    button: {
        marginLeft: '0%'
    }
})