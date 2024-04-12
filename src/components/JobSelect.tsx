import { Image, Pressable, StyleSheet, Text, View } from "react-native"

export default function JobSelect(props) {
    const { categories, items, setItems } = props

    return (
        <View style={styles.job_checkbox_container}>
            {categories.map((item, index) => {
                return (
                    <Pressable style={items.includes(item.name) ? styles.active_job_checkbox : styles.job_checkbox} key={index} onPress={() => {
                        const value = items.includes(item.name)
                        const item_delete = items.slice()
                        item_delete.splice(items.indexOf(item.name), 1)
                        setItems(!value ? [...items, item.name] : item_delete)
                    }}>
                        <Text style={styles.job_text}>{item.name}</Text>
                        <Image source={item.img} />
                    </Pressable>)
            })}
        </View>
    )
}

const styles = StyleSheet.create({
    job_checkbox: {
        flexDirection: 'row',
        width: '50%'
    },
    active_job_checkbox: {
        flexDirection: 'row',
        width: "50%",
        backgroundColor: 'orange'
    },
    job_checkbox_container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        width: "70%",
        justifyContent: 'space-between',
        marginLeft: "10%"
    },
    job_text: {
        margin: "3%"
    },
})