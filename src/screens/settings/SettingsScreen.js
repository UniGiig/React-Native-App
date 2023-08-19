import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/reducers/authReducer';
import { Text, View, Alert, Pressable, Image, ScrollView,StyleSheet } from "react-native";
import { useCallback, useEffect, useState } from "react";
import React from 'react';
import { Ionicons, Foundation, SimpleLineIcons, FontAwesome, Entypo } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { RNS3 } from 'react-native-aws3';
import constants from '../../constants/constants';
import apis, { boringApiPostRequest } from '../../api_services/apis';
import { endpoints } from '../../api_services/endpoints';
import { fontSize, moderateScale, verticalScale } from '../../constants/responsive';

export default function SettingsScreen({ navigation }) {
    const tokenData = useSelector(state => state.auth.tokenData)
    const token = useSelector(state => state.auth.token);
    const [image, setImage] = useState(require('../../../assets/Ellipse11392-removebg-preview.png'))

    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });



        if (result.canceled) {
            return
        }
        // alert(result.assets[0].uri)
        const modifiedImage = {
            uri: result.assets[0].uri,
            name: tokenData._id + ".png",
            type: "image/png"
        }

        const response = await RNS3.put(modifiedImage, constants.aws_s3_options)
        if (response.status !== 201) {
            throw new Error("Failed to upload image to S3");
        }

        console.log(response.body);

        boringApiPostRequest({
            endPoint: endpoints.shared.uploadProfilePic,
            data: {
                profilePicURL: response.body.postResponse.location
            },
            token
        })

        // await apis.getApiCallPromise(endpoints.shared.uploadProfilePic, '', token)

        setImage({ uri: result.assets[0].uri })
    };

    // Get the image from the S3 bucket based on the user's id and set it as the profile picture if it exists
    useEffect(() => {
        apis.postApiCall(endpoints.shared.profileInfo, {}, token, async (res) => {
            console.log('profile info');
            console.log(res.data);

            const image = res.data.profilePicture && { uri: res.data.profilePicture }
            image && setImage(image)
        }, (err) => {
            console.log(err);
        })
    }, [token])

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
                cancelable: true,
            }
        );


    const data = [
        {
            name: "Account Info",
            destination: "Account Info",
            iconUrl: <Ionicons name="person" size={24} color="red" />
        },
        {
            name: "Saved Gigs",
            destination: "",
            iconUrl: <FontAwesome name="flag" size={24} color="red" />
        },
        {
            name: "Notification Preferences",
            destination: "",
            iconUrl: <FontAwesome name="bell" size={24} color="red" />
        },
        {
            name: "Login & Security",
            destination: "",
            iconUrl: <Entypo name="lock" size={24} color="red" />
        },
        {
            name: "Data & Privacy",
            destination: "",
            iconUrl: <Ionicons name="md-person-sharp" size={24} color="red" />
        },
        {
            name: "Support",
            destination: "",
            iconUrl: <Foundation name="lightbulb" size={24} color="red" />
        },
        {
            name: "Close your account",
            destination: "Close Account",
            iconUrl: <FontAwesome name="flag" size={24} color="red" />
        }
    ]


    const renderItem = useCallback((imagesource,text,destination)=>{
        return   <View style={styles.menuItemContainer}>
          <View style={{ flexDirection: "row" }}>
            {imagesource}
            <Text style={styles.menuItemText}>{text}</Text>
          </View>
          <Pressable onPress={() => navigation.navigate(destination)} >
          <SimpleLineIcons name="arrow-right" size={15} color="black" />
          </Pressable>
        </View>
    },[])
    
    return (
        <ScrollView style={styles.container}>
           <View style={styles.headerContainer}>
                <Text style={{ color: "white", fontSize: 21, fontWeight: '600', alignSelf: "center", marginTop: 30, marginBottom: 30 }}>Account</Text>
                <Pressable  onPress={pickImage}>
                    <Image style={{ alignSelf: "center", marginTop: "10%%", width: moderateScale(100), height: moderateScale(100), borderRadius: moderateScale(100)/2 }} source={image} />
                </Pressable>
                <Text style={{ color: "white", fontSize: 17, fontWeight: '700', marginTop: 30, alignSelf: "center" }}>William Jones </Text>
            </View>

            {data.map(item => (
            
                renderItem(item.iconUrl,item.name,item.destination)
            ))}

         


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