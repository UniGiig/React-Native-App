// import * as React from 'react';
import { 
    View, 
    Text, 
    Alert,
    Button, 
    FlatList,
    Platform,
    ScrollView,
    StatusBar,
    Switch,
    TouchableWithoutFeedback,} from 'react-native';

import styled from 'styled-components';
import {StyleSheet} from 'react-native';
import { AntDesign, FontAwesome, Ionicons } from '@expo/vector-icons';

const textAlignments = ['auto', 'left', 'right', 'center', 'justify'];

const data = [
    {
        
        title: "Lawn mower",
        name: "Aadi Patangi",
        date: "Thursday June 2",
        time: "3 hours",
        price: "$20/hr",
        location: "Pleasanton, California",
        spent: "$200",
        description: "This is a long term position"
    },
    {
        
        title: "Babysitter",
        name:"Saurabh Jorapur",
        date: "Thursday, June 15, 2023",
        time: "5 hours",
        price: "$20/hr",
        location: "Pleasanton, California",
        spent: "$300",
        description: "This is a long term position"
    },
    {
        title: "Tennis Coach",
        name:"Aarav Juneha",
        date: "Thursday, June 17, 2023",
        time: "9 hours",
        price: "$20/hr",
        location: "Pleasanton, California",
        spent: "$20/hr",
        description: "This is a long term position"
    },
    {
        title: "Golf Instructor",
        name:"Richie",
        date: "Thursday, June 20, 2023",
        time: "7 hours",
        price: "$20/hr",
        location: "Pleasanton, California",
        spent: "$200",
        description: "This is a long term position"
    }
]

export default function HomeScreen({ navigation }) {
    return (
        
        <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center',marginTop:50 }}>
            {/* <Text onPress  ={() => {navigation.navigate('Hireme')}}> ✔️</Text> */}
            <Text onPress  ={() => {navigation.navigate('Categories')}}>📍</Text>
         
            <Text onPress  ={() => {navigation.navigate('StudentCategories')}}>💬</Text>
            <Text onPress  ={() => {navigation.navigate('SetupScreen')}}>🍎</Text>

            <Text onPress={() => {navigation.navigate("ReviewStudent")}}>🍉</Text>
            <Text onPress={() => {navigation.navigate("HireNow")}}>🍉</Text>
            <Text onPress={() => {navigation.navigate("SetupScreen")}}>🍉</Text>
            <Text onPress  ={() => {navigation.navigate('ChangePassword')}}>📍</Text>

            <Text style={[{fontSize:20,paddingBottom:30}]}>Future Searchbar - Algolia API</Text>
            <Text onPress={() => {navigation.navigate("AccountInfo")}}>🍉</Text>

            <Text onPress={() => {navigation.navigate("StudentHomeScreen")}}>🍉</Text>
            <Text
                onPress={() => alert('This is the "Jobs" screen.')}
                style={[{ fontSize: 30, fontWeight: 'bold',paddingBottom:20}]}>Jobs you might like</Text>
                

                
                
                


                {/*
                <Text style={{fontSize:15,paddingTop:30}}>Browse jobs that match your experience to a client's hiring preferences. Ordered by most relevant</Text>
                <Text style={{fontSize:15,fontWeight:"bold",fontStyle:"italic" ,paddingRight:30,paddingTop:10,paddingLeft:150,}}>Thursday, June 15, 2023</Text> 
                <Text style={{fontSize:15,fontWeight:"bold",fontStyle:"italic" ,paddingRight:30,paddingTop:60,paddingLeft:150}}>3 hours</Text> 
                <Text style={{fontSize:15,fontWeight:"bold",fontStyle:"italic" ,paddingTop:0,paddingBottom:2}}>$200</Text>
                <Text style={{fontSize:15,fontWeight:"bold",fontStyle:"italic" ,paddingTop:30,paddingBottom:10}}>📍</Text>
                <Text style={{fontSize:15,fontStyle:"italic" ,paddingRight:30,paddingTop:10,paddingLeft:5}}>This is a long term position to write 2 pieces of work a week on celebrity news. 750 words each.</Text> 
                <Text style={{fontSize:15,fontWeight:"bold",fontStyle:"italic" ,paddingRight:30,paddingTop:30,paddingLeft:5}}>✔️Payment verified: $200 spent</Text> */}

                    <Text style={StyleSheet.compose(styles.text,styles.paddingbott)} >Browse jobs that match your experience to a client's hiring preferences. Ordered by most relevant</Text>

                        {data.map((item, index) => {
                        return (<View style={styles.jobs_container} key={index}>

                            <Text style={StyleSheet.compose(styles.text, styles.date)}>{item.title}</Text> 
                            <Text style={StyleSheet.compose(styles.text,styles.date)}>{item.name}</Text>
                            <Text style={StyleSheet.compose(styles.text, styles.date)}>{item.date}</Text>
                            <Text style={StyleSheet.compose(styles.text,styles.date)}>{item.time}</Text> 
                            <Text style={StyleSheet.compose(styles.text,styles.date)}>{item.price}</Text>
                            <Text style={StyleSheet.compose(styles.text,styles.date)}><Ionicons name="location-outline" size={24} color="black" /> {item.location}</Text>
                            {/* <Text style={StyleSheet.compose(styles.text,styles.date)}>✔️Payment verified: {item.spent} spent</Text> */}
                            <Text style={styles.text}>{item.description}</Text>
                            <Text onPress  ={() => {navigation.navigate('Details')}}style={styles.text}>✅</Text>
                            <Text onPress = {() => Alert.alert('Chat')}style={styles.text}><FontAwesome name="wechat" size={24} color="black" /></Text>
                        </View>)
                        })}                   
        </ScrollView>
        
    );
}

const styles = StyleSheet.create({
    text: {
        fontSize: 15
    },
    date: {
        fontWeight: 'bold',
        fontStyle: 'italic'
    },
    paddingbott:{
        paddingBottom:20
    },
    jobs_container: {
        borderWidth: 1,
        marginBottom: 18,
        
        padding: 5,
        borderColor: 'grey',
        borderRadius: 5
    }
})