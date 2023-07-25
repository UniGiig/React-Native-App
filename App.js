import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import HomeScreen from "./src/HomeScreen"
import JobPosting from "./src/JobPosting"
import HireNow from './src/HireNow'
import ViewJob from './src/ViewJob'
import InboxScreen from './src/InboxScreen'
import MyGigs from './src/MyGigs';


export default function App() {
  return (
    <View style={styles.container}>
      <MyGigs/>
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  }
});


