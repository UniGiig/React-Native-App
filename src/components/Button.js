// @ts-check
import React from "react";
import { Text, Pressable } from "react-native";
import { buttonStyles } from "../screens/SharedStyles";

export default function Button(props) {
    const { onPress, title = "Save", style = buttonStyles } = props;

    return (
        <Pressable style={style.button} onPress={onPress}>
            <Text style={style.text}>{title}</Text>
        </Pressable>
    );
}
