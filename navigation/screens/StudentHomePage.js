import * as React from "react";
import { Text } from "react-native";

export default function StudentHomePage({navigation, route}) {
    return (
        <Text style={{alignSelf: "center", marginTop: 100}}>JWT Token: {route.params.jwt}</Text>
    );
}