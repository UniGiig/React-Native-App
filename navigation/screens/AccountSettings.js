// import {Text} from "react-native";
// import { Entypo, MaterialIcons } from "@expo/vector-icons";
// import * as Location from "expo-location";
// import { useState } from "react";
// import React from 'react';
// import { ScrollView } from "react-native-gesture-handler";
// import { Ionicons } from '@expo/vector-icons';
// import { FontAwesome } from '@expo/vector-icons';
// import { AntDesign } from '@expo/vector-icons';
// import { SimpleLineIcons } from '@expo/vector-icons';
// import { Foundation } from '@expo/vector-icons';


// const showAlert = () =>
//   Alert.alert(
//     'Are you sure you want to log out?',
//     '',
//     [
//       {
//         text: 'Confirm',
     
     
//       },
//     ],
//     {
//       cancelable: true,
//       onDismiss: () =>
//         Alert.alert(
//           'This alert was dismissed by tapping outside of the alert dialog.',
//         ),
//     },
//   );

// export default function HiremeScreen({ navigation }) {
//     const [description,setDescription] = useState('')
//     const data = [
//         {
//             name: "Account Info",
//             destination: "",
//             iconUrl: <Ionicons name="person" size={24} color="red" />
//         },
//         {name: "Saved Gigs",
//         destination: "",
//         iconUrl:<FontAwesome name="bell" size={24} color="red" />},
//         {name: "Notification Preferences",
//         destination: "",
//         iconUrl: require("")},
//         {name: "Login & Security",
//         destination: "",
//         iconUrl: require("")},
//         {name: "Data & Privacy",
//         destination: "",
//         iconUrl: require("")},
//         {name: "Support",
//         destination: "",
//         iconUrl: require("")},
//         {name: "Close your account",
//         destination: "",
//         iconUrl: require("")}
       
//     ]

    
//     return (
//         <ScrollView>
//         <View style={{width:388,height:307,backgroundColor:"rgba(233, 27, 27, 1)",borderRadius:15}}>
//             <Text style={{color:"white",fontSize:21,fontWeight:600,alignSelf:"center",marginTop:30,marginBottom:30}}>Account</Text>
//             {/* <Image style={{alignSelf:"center",width:97,height:97}} source={require('../../Ellipse11401.png')}  /> */}
//             <Image style={{alignSelf:"center",marginTop:50, width:138,height:138}}source={require('../../Ellipse11392-removebg-preview.png')}  />

//             <Text style={{color:"white",fontSize:17,fontWeight:700,marginTop:30,alignSelf:"center"}}>William Jones </Text>
//             </View>


        
            


//             {data.map(()=>(<View style={{flexDirection:"row",marginTop:30,marginLeft:20,justifyContent: 'space-between',width:200}}>
//                 <Text><Ionicons name="person" size={24} color="red" /></Text>
//                 <Text style={{fontSize:15,fontWeight:500}}>Account Info</Text>
//                 <SimpleLineIcons name="arrow-right" size={24} color="black" />
//             </View>))}

//             <View style={{flexDirection:"row",marginTop:30,marginLeft:20,justifyContent:"space-between",width:200}}>
//                 <Text><FontAwesome name="bell" size={24} color="red" /></Text>
//                 <Text style={{fontSize:15,fontWeight:500,marginLeft:50}}>Notifications Preferences </Text>
//                 <Text><SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>
//             </View>

//             <View style={{flexDirection:"row",marginTop:30,marginLeft:20,justifyContent:"space-between",width:200}}>
//                 <Text><Entypo name="lock" size={24} color="red" /></Text>
//                 <Text style={{fontSize:15,fontWeight:500,marginRight:-30}}>Login & Security <SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>
//             </View>
//             <View style={{flexDirection:"row",marginTop:30,marginLeft:20,justifyContent: 'space-between',width:200}}>
//                 <Text><Ionicons name="md-person-sharp" size={24} color="red" /></Text>
//                 <Text style={{fontSize:15,fontWeight:500,marginRight:-15}}>Data & Privacy<SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>
//             </View>
//             <View style={{flexDirection:"row",marginTop:30,marginLeft:20,justifyContent: 'space-between',width:200}}>
//                 <Text><Foundation name="lightbulb" size={24} color="red" /></Text>
//                 <Text style={{fontSize:15,fontWeight:500,marginRight:30}}>Support<SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>
//             </View>
//             <View style={{flexDirection:"row",marginTop:30,marginLeft:20,justifyContent: 'space-between',width:200}}>
//                 <Text><FontAwesome name="flag" size={24} color="red" /></Text>
//                 <Text style={{fontSize:15,fontWeight:500,marginRight:-55}}>Close Your Account <SimpleLineIcons name="arrow-right" size={24} color="black" /></Text>
//             </View>





//             <Pressable 
//                 style={{

//                     paddingTop: 10,
//                     width: 300,
//                     height: 50,
//                     //alignContent:"center",
//                     alignSelf:'center',
//                     alignItems:'center',
//                     borderRadius:11,
//                     borderWidth:1,
//                     marginTop:15,
//                     borderColor:"black",
//                     backgroundColor:"white",
                    
                    
                    

//                 }}
//                 // onPress = {() => Alert.alert('Are you sure you want to log out?')}
//                 onPress={showAlert}



//             >

//                 <Text style={{fontSize:25, alignItems:"center"}}>Log Out</Text>
//             </Pressable>






            


//         </ScrollView>
        
        
//     );
// }
