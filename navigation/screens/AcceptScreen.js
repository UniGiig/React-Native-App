// @ts-nocheck
import { View, Text,Pressable } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
export default function DetailsScreen({ navigation }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text
                onPress={() => navigation.navigate('Home')}
                style={{ fontSize: 80, fontWeight: 'bold' }}>✅</Text>
            <Text
                onPress={() => navigation.navigate('Home')}
                style={{ fontSize: 40,paddingTop:20 }}> Review and Apply</Text>
            <Text
                onPress={() => navigation.navigate('Home')}
                style={{ fontSize: 20,paddingTop:20 }}> Dont worry, you wont be billed until your task is complete </Text>

        </View>


    );
};