import { useContext, useState } from "react";
import { TextInput } from "react-native";
import { StateContext } from "../../../StateContext";


function PhoneNumberScreen() {
    const state = useContext(StateContext)

    const [number, setNumber] = useState(state.user.phoneNumber)

    return (
        <View>
            <TextInput
                value={number}
                onChangeText={setNumber}
            />
        </View>
    )
}