import React from 'react';
import { Pressable } from 'react-native';

export const TouchableOpacity =  function ({ children, style={}, ...props }) {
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

export default TouchableOpacity;
