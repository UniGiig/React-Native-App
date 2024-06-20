import { useState } from "react";
import {
    StyleSheet,
    TextInput,
    Text,
    View,
    KeyboardAvoidingView,
} from "react-native";
import { buttonStyles } from "../../SharedStyles";
import Button from "../../../components/Button";
import { useDispatch } from "react-redux";
import { apiPostRequest } from "../../../redux/reducers/otpDataReducer";
import { endpoints } from "../../../api_services/endpoints";
import { login } from "../../../redux/reducers/authReducer";

export default function SignUp1Screen() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [address, setAddress] = useState("");
    const dispatch = useDispatch();

    return (
        <KeyboardAvoidingView behavior="padding" enabled style={styles.content}>
            <Text style={styles.title}>Welcome to Unigiig</Text>
            <Text style={styles.heading}>Setup your profile</Text>
            <Text>This information needs to be accurate.</Text>
            <TextInput
                value={firstName}
                onChangeText={setFirstName}
                placeholder="John"
                style={styles.name}
            />
            <TextInput
                value={lastName}
                onChangeText={setLastName}
                placeholder="Doe"
                style={styles.name}
            />
            <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder="123 Main Street, CA 45678"
            />
            <Button
                title="Next"
                onPress={async () => {
                    dispatch(
                        apiPostRequest({
                            endPoint: endpoints.finishClientAuth,
                            data: {
                                firstName,
                                lastName,
                                address,
                            },
                            action: login({ isClient: true }),
                        })
                    );
                }}
                style={{
                    button: StyleSheet.compose(
                        buttonStyles.button,
                        styles.button
                    ),
                    text: buttonStyles.text,
                }}
            />
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    content: {
        margin: "2%",
        alignItems: "center",
        justifyContent: "space-around",
    },
    checkbox_container: {
        display: "flex",
        flexDirection: "row",
        flexWrap: "nowrap",
        margin: "1%",
    },
    checkbox: {
        borderRadius: 10,
    },
    checkbox_text: {
        marginLeft: "2%",
    },
    title: {
        fontSize: 40,
        fontFamily: "PoppinsBold",
    },
    heading: {
        fontSize: 30,
    },
    name: {
        borderColor: "red",
        borderWidth: 1,
    },
    button: {
        marginLeft: 0,
    },
});
