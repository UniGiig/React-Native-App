// @ts-nocheck
import { View, Text, Pressable } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
export default function DetailsScreen({ navigation,route }) {
    console.log(route)
    const {gigtitle,gigdescription,gigservice,gigprice,gigtime} = route.params
    
    return (
        <>
            <Pressable style={{ alignItems: 'center' }}>
                <Text
                    onPress={() => navigation.navigate('Home')}><Ionicons name="checkmark" size={90} color="green" /></Text>
            </Pressable>
            <Text
                onPress={() => navigation.navigate('Home')}
                style={{ fontSize: 40, paddingTop: 1,alignItems:'top',paddingBottom:20 }}> Review and Apply</Text>
            <Text
                onPress={() => navigation.navigate('Home')}
                style={{ fontSize: 20, paddingTop: 1 }}> Dont worry, you wont be billed until your task is complete </Text>

            <Text
                style={{ fontWeight: "bold", fontSize: 25, paddingTop: 25 }}>{gigdescription}</Text>

            <Text
                style={{ fontSize: 15, paddingTop: 15}}> ⬛️ {gigtitle}</Text>
            <Text
                style={{ fontSize: 15, paddingTop: 15 }}>⬛️ {gigtime.toLocaleTimeString()}</Text>
            <Text
                style={{ fontSize: 15, paddingTop: 15 }}>⬛️ 3 Hours</Text>

            <Text
                style={{ fontSize: 15, paddingTop: 15, paddingBottom:20 }}>⬛️ {gigprice}</Text>
            <Text
                style={{fontSize:15}}> ⬛️ Location</Text>

            <Text onPress={() => {navigation.navigate('Profile')}}>💬</Text>

          
   



            <Pressable
                style={{

                    paddingTop: 10,
                    width: 300,
                    height: 50,
                    backgroundColor: 'gray',
                    //alignContent:"center",
                    alignSelf:'center',
                    alignItems:'center',
                    borderRadius:60

                }}

            >

                <Text style={{fontSize:25, alignItems:"center"}}>Apply</Text>
            </Pressable>

        </>
    );

} 