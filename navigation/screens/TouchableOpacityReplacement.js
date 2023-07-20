import * as React from "react";
import { Animated, Pressable, Easing } from 'react-native';

export default TouchableOpacity = ({ children, ...props }) => {
    const fadeAnim = React.useRef(new Animated.Value(1)).current;
    const onPress = props.onPress;
    delete props.onPress;

    const fadeIn = () => {
        Animated.timing(fadeAnim, {
            toValue: 0.2,
            duration: 150,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.quad),
        }).start();
    };

    const fadeOut = () => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.quad),
        }).start();
        onPress && onPress();
    };

    return (
        <Animated.View style={{ opacity: fadeAnim }}>
            <Pressable {...props} onPressIn={fadeIn} onPressOut={fadeOut}>
                {children}
            </Pressable>
        </Animated.View>
    );
};