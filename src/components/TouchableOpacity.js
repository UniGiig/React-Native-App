import React, { useRef } from 'react';
import { Animated, Pressable, Easing } from 'react-native';

export default function TouchableOpacityOld({ children, onPress, ...props }) {
    const fadeAnim = useRef(new Animated.Value(1)).current;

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
        // We removed on press from the list and are now manually calling it.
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

export function TouchableOpacity({ children, style={}, ...props }) {
    return (
        <Pressable {...props} style={[
            ...Array.from(style),
            ({ pressed }) => ({
                opacity: pressed && 0.2
            })
        ]}>
            {children}
        </Pressable>
    )
}