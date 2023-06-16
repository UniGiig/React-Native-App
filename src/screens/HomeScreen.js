import { useState, useContext } from 'react'
import { StyleSheet, Text, TextInput, View, Image } from 'react-native';

export default function HomeScreen() {
    data = [
        {
            id: 1,
            name: "Bob",
            image: require('../../assets/google.png')
        },
        {
            id: 2,
            name: "Alice",
            image: require('../../assets/google2.png')
        },
        {
            id: 3,
            name: "Max",
            image: require('../../assets/adaptive-icon.png')
        },
        {
            id: 4,
            name: "Sam",
            image: require('../../assets/icon.png')
        }
    ]

    const [searchQuery, setSearchQuery] = useState('')

    return (
        <>
            <Text style={styles.title}>
                I need help with ...
            </Text>
            <View style={styles.search}>
                <TextInput placeholder='Search' onChangeText={setSearchQuery} value={searchQuery} />
            </View>
            <View style={styles.items}>
                
                {data.map(item => {
                    return (
                    <View key={item.id}>
                        <Image source={item.image} style={styles.image} />
                        <Text style={styles.text}>{item.name}</Text>
                    </View>)
                })}
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 25,
        fontWeight: 600,
        padding: 10
    },
    search: {
        padding: 10,
        marginHorizontal: 50,
        borderWidth: 1,
        borderRadius: 10
    },
    items: {
        flexDirection: 'row',
        flexWrap: "wrap",
        justifyContent: "space-around"
    },
    image: {
        width: 100,
        height: 100
    },
    text: {
        fontSize: 20,
        textAlign: "center"
    }
})