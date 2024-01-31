import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

export default function OTPInputs({ 
    handleChange = console.log,
    numberOfInputs = 6,
    inputStyle = {}, 
}) {
    return (
        <>
            <View style={styles.root}>
                {
                    Array(numberOfInputs).fill().map((_, index) => (
                        <TextInput
                            style={styles.input}
                            maxLength={1}
                            keyboardType="number-pad"
                            key={index}
                            onChangeText={text => handleChange(text, index)}
                        />
                    ))
                }
            </View>
            <Text>abc</Text>
        </>
    );
}

const styles = StyleSheet.create({
    root: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    input: {
        width: 46,
        height: 49,
        lineHeight: 20,
        paddingTop: "auto",
        textAlign: "center",
        fontSize: 24,
        fontWeight: "bold",
        borderColor: "rgba(0, 0, 0, 0.28)",
        borderStyle: "solid",
        borderWidth: 1,
        borderRadius: 9,
    },
});