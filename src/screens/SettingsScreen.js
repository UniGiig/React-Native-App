import { useDispatch } from 'react-redux';
import { logout } from '../redux/reducers/authReducer';

// export default function SettingsScreen() {

//     return (
//         <>
//             <Text>
//                 Hello! You have succesfully logged in.
//                 SettingsScreen
//             </Text>
//             <Button 
//                 onPress={() => {
//                     dispatch(logout())
//                 }}
//                 title="Log out"
//             />
//         </>
//     )
// }

// const styles = StyleSheet.create({
// })
import { Text, View, Alert, FlatList, TouchableOpacity, Pressable, Image,StyleSheet } from "react-native";

import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useState } from "react";
import { useEffect, useCallback } from "react";
import { SafeAreaView, TextInput } from 'react-native';
import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
// import UploadImage from './UploadImage';
import { ScrollView } from "react-native-gesture-handler";
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { SimpleLineIcons } from '@expo/vector-icons';
import { Foundation } from '@expo/vector-icons';
import { fontSize, moderateScale, verticalScale } from '../constants/responsive';

export default function HiremeScreen({ navigation }) {
    const [description, setDescription] = useState('')

    const dispatch = useDispatch()

    const showAlert = () =>
        Alert.alert(
            'Are you sure you want to log out?',
            '',
            [
                {
                    text: 'Confirm',
                    isPreferred: true,
                    style: 'default',
                    onPress: () => dispatch(logout()),
                },
                {
                    text: 'Cancel',
                    isPreferred: false,
                    style: 'cancel'
                },
            ], {
            cancelable: false,
        }
        );



const renderItem = useCallback((imagesource,text)=>{
    return   <View style={styles.menuItemContainer}>
      <View style={{ flexDirection: "row" }}>
        <Ionicons name={imagesource} size={24} color="red" />
        <Text style={styles.menuItemText}>{text}</Text>
      </View>
      <SimpleLineIcons name="arrow-right" size={15} color="black" />
    </View>
},[])









    return (
      
        <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Account</Text>
        <Image
          style={styles.profileImage}
          source={require('../../assets/Ellipse11392-removebg-preview.png')}
        />
        <Text style={styles.profileName}>William Jones</Text>
      </View>

   

      {renderItem("person","Account Info")}
      {renderItem("flag","Save gigs")}
      {renderItem("bell","Notifications Preferences")}
      {renderItem("lock","Login & Security ")}
      {renderItem("lock","Data & Privacy")}
       {renderItem("lightbulb","Support")}
       {renderItem("flag","Close Your Account")}



      <Pressable style={styles.logoutButton} onPress={showAlert}>
        <Text style={styles.logoutButtonText}>Log Out</Text>
      </Pressable>
    </ScrollView>


    );
    }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: verticalScale(20),
  },
  headerContainer: {
    width: '100%',
    height: verticalScale(240),
    backgroundColor: "rgba(233, 27, 27, 1)",
    borderBottomEndRadius: moderateScale(15),
    borderBottomStartRadius: moderateScale(15),
  },
  headerText: {
    color: "white",
    fontSize: fontSize(15),
    fontWeight: "300",
    alignSelf: "center",
    marginTop: verticalScale(30),
  },
  profileImage: {
    alignSelf: "center",
    marginTop: verticalScale(30),
    width: 100,
    height: 100,
  },
  profileName: {
    color: "white",
    fontSize: fontSize(15),
    fontWeight: "300",
    marginTop: verticalScale(20),
    alignSelf: "center",
  },
  menuItemContainer: {
    flexDirection: "row",
    marginTop: verticalScale(20),
    justifyContent: 'space-between',
    width: '100%',
    alignItems: "center",
    paddingHorizontal: moderateScale(20),
  },
  menuItemText: {
    fontSize: fontSize(13),
    fontWeight: "400",
    marginLeft: moderateScale(10),
  },
  arrowIcon: {
    name: "arrow-right",
    size: 15,
    color: "black",
  },
  logoutButton: {
    marginTop: verticalScale(30),
    justifyContent: 'center',
    width: '90%',
    height: moderateScale(50),
    alignItems: "center",
    alignSelf: 'center',
    alignItems: 'center',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "black",
    backgroundColor: "white",
  },
  logoutButtonText: {
    fontSize: 25,
    alignItems: "center",
  },
});


