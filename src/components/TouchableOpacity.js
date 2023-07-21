import React, { useRef } from 'react';
import { TouchableOpacity, Animated, Pressable, Easing } from 'react-native';
import { Pressable } from "react-native";

export default function TouchableOpacity({ children, onPress, ...props }) {
    const fadeAnim = useRef(new Animated.Value(1)).current;
    const onPress = onPress

    const fadeIn = () => {
        // Will change fadeAnim value to 1 in 5 seconds
        Animated.timing(fadeAnim, {
            toValue: 0.2,
            duration: 150,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.quad)
        }).start();
    };

    const fadeOut = () => {
        // Will change fadeAnim value to 0 in 3 seconds
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.quad)
        }).start();
        onPress && onPress()
    };

    return (
        <Animated.View style={{ opacity: fadeAnim }}>
            <Pressable {...props} onPressIn={fadeIn} onPressOut={fadeOut}>
                {children}
            </Pressable>
        </Animated.View>
    )
}