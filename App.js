import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import HomeScreen from "./src/HomeScreen"
import JobPosting from "./src/JobPosting"
import HireNow from './src/HireNow'
import ViewJob from './src/ViewJob'
import InboxScreen from './src/InboxScreen'



export default function App() {
  return (
    <View style={styles.container}>
      <InboxScreen/>
      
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


