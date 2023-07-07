export const Categories() {
    function selectTask(index) {
        const temp = data

        for (let i = 0; i < temp.length; i++) {
            if (i == index) {
                temp[i].isSelected = true
            } else {
                temp[i].isSelected = false
            }
        }
        setData([...temp])
    }
    const renderItem = ({ item, index }) => {
        return <Pressable
            onPress={() => selectTask(index)}

            style={[styles.boxContainer, { backgroundColor: item.isSelected ? "#F26647" : "white" }]}

        >

            <MaterialIcons name="house" size={60} color="black" />
            {/* <Image resizeMode="contain" source={{uri:"https://w7.pngwing.com/pngs/407/726/png-transparent-cartoon-school-cartoon-child-child-photography-hand-thumbnail.png"}}/> */}
            <Text style={styles.textStyle}>{item.title}</Text>
        </Pressable>
    }


    return (
        <FlatList
            numColumns={2}
            data={data}
            style={{ flex: 1, }}
            contentContainerStyle={{ alignItems: 'center' }}
            renderItem={renderItem}
            keyExtractor={item => item.id}
        />
    );
}

const styles = StyleSheet.create({
    boxContainer: {
        height: 100,
        width: "42%",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.44,
        shadowRadius: 10.32,

        elevation: 16,
        margin: "4%",
        backgroundColor: "#F26647",
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center'
    }, textStyle: {
        fontSize: 15, color: "balck"

    }
})
}