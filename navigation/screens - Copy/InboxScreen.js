import * as React from 'react';
import { View, Text, Image, ScrollView, Button } from 'react-native';
import { styled } from 'nativewind';
import Svg, { Path, Circle } from "react-native-svg";
import { LinearGradient } from 'expo-linear-gradient';
import Constants from 'expo-constants'
import * as Font from 'expo-font';
import AppLoading from 'expo-app-loading';
import { Dimensions } from "react-native";
// import {request, PERMISSIONS, RESULTS} from 'react-native-permissions';
const StyledView = styled(View);
const StyledImage = styled(Image);
const StyledText = styled(Text);

export default function InboxScreen({ navigation }) {
    const [IsReady, SetIsReady] = React.useState(false);

    const LoadFonts = async () => {
      await Font.loadAsync({
        'Poppins': require('./assets/Poppins-Regular.ttf'),
      });
      // await request(PERMISSIONS.IOS.LOCATION_ALWAYS);      
    };

    if (!IsReady) {
      return (
        <AppLoading
          startAsync={LoadFonts}
          onFinish={() => SetIsReady(true)}
          onError={() => {}}
        />
      );
    }
    return (
      <ScrollView>
        {/* Email Verification Page */}
        {/* <View style={{width: Dimensions.get('window').widths,
height: 650,
borderRadius: 40,
backgroundColor: "#FFF",
alignItems: 'center', paddingTop: 75}}>
          <View style={{width: 191,
height: 191,borderRadius: 191,
backgroundColor: "rgba(0, 0, 0, 0.05)",justifyContent: 'center',
  alignItems: 'center'}}>
            <View>
              <Svg
                width={100}
                height={80}
                viewBox="0 0 100 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <Path
                  d="M4.279 4.464V.644a3.82 3.82 0 00-3.82 3.82h3.82zm91.671 0h3.82a3.82 3.82 0 00-3.82-3.82v3.82zM4.279 8.284H95.95V.644H4.279v7.64zm87.851-3.82V65.58h7.64V4.464h-7.64zm-6.366 67.48h-71.3v7.64h71.3v-7.64zM8.098 65.58V4.464H.458V65.58h7.64zm6.366 6.366a6.368 6.368 0 01-6.366-6.366H.458a14.005 14.005 0 0014.006 14.005v-7.64zm77.666-6.366a6.368 6.368 0 01-6.366 6.366v7.639A14.005 14.005 0 0099.77 65.579h-7.64z"
                  fill="#EC3229"
                />
                <Path
                  d="M5.162 5.264L50.114 49.29 93.551 6.274"
                  stroke="#EC3229"
                  strokeWidth={8.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Svg
                width={25}
                height={26}
                viewBox="0 0 25 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{position: "absolute", top: -10, right: -10}}
              >
                <Circle cx={12.4419} cy={12.7674} r={12.3953} fill="#fff" />
              </Svg>
              <Svg
                width={6}
                height={11}
                viewBox="0 0 6 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{position: "absolute", top: -2.5, right: 0}}
              >
                <Path
                  d="M3.065 3.53l-1.59.72-.99-2.235L3.8.5h1.905V11h-2.64V3.53z"
                  fill="#EC3229"
                />
              </Svg>
            </View>
          </View>
          <Text style={{ color: "rgba(26, 28, 31, 0.58)", textAlign: "center", fontSize: 17, fontFamily: "Poppins", lineHeight: 27, paddingTop: 30}}>Please enter the 5 digit code sent to yelasjame@edu.com</Text>
          <View style={{ flexDirection: 'row', paddingTop: 30}}>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
          </View>
          <Text style={{ color: "#000", textAlign: "center", fontSize: 14, fontFamily: "Poppins", fontWeight: 500, lineHeight: 27, textDecorationLine: "underline", paddingTop: 30, paddingBottom: 30}}>Resend Code</Text>
        <LinearGradient colors={['#F26647', '#E91B1B']} style={{
      "borderRadius": 11,
      "backgroundColor": "linear-gradient(122deg,  0%,  100%)",
      "width": 319,
      "height": 58.748,
      "flexShrink": 0,
      justifyContent: 'center', //Centered vertically
      alignItems: 'center',
    }} start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}>
          <Svg
            width={50}
            height={19}
            viewBox="0 0 50 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <Path
              d="M7.895 14H5.933L.623 1.4H3.16l3.762 9.144L10.667 1.4h2.538L7.895 14zm14.377-3.852h-7.434c.168.612.498 1.11.99 1.494a2.862 2.862 0 001.746.558c.924 0 1.656-.33 2.196-.99l2.178.63a4.637 4.637 0 01-1.818 1.782c-.768.432-1.62.648-2.556.648-1.44 0-2.646-.468-3.618-1.404-.96-.96-1.44-2.142-1.44-3.546 0-1.416.468-2.592 1.404-3.528.948-.948 2.118-1.422 3.51-1.422s2.556.474 3.492 1.422c.948.948 1.422 2.124 1.422 3.528 0 .228-.024.504-.072.828zm-7.416-1.746h5.166a2.729 2.729 0 00-.99-1.422 2.66 2.66 0 00-1.638-.54c-.588 0-1.116.18-1.584.54-.468.36-.786.834-.954 1.422zM25.972 4.64v1.152c.648-.948 1.674-1.422 3.078-1.422v2.502a2.259 2.259 0 00-.918-.198c-.624 0-1.14.21-1.548.63-.408.408-.612.924-.612 1.548V14h-2.25V4.64h2.25zM32.528 14h-2.25V4.64h2.25V14zM31.394 3.812c-.408 0-.75-.138-1.026-.414a1.427 1.427 0 01-.396-1.026c0-.408.132-.744.396-1.008A1.393 1.393 0 0131.394.95c.408 0 .75.138 1.026.414.276.264.414.6.414 1.008 0 .408-.138.75-.414 1.026-.264.276-.606.414-1.026.414zm5.948-.036v.864h2.232v1.944h-2.232V14h-2.25V6.584H33.67V4.64h1.422V3.47c0-.852.306-1.56.918-2.124C36.646.782 37.414.5 38.314.5h1.26v2.142h-1.098c-.324 0-.594.108-.81.324a1.099 1.099 0 00-.324.81zm5.898 10.692l.252-.648-3.6-9.18h2.322l2.395 6.318 2.447-6.318h2.323l-4.23 10.584c-.397.984-.919 1.698-1.566 2.142-.648.456-1.489.684-2.52.684h-.36v-2.142h.36c1.067 0 1.793-.48 2.177-1.44z"
              fill="#fff"
            />
          </Svg>
        </LinearGradient>
        </View> */}
        {/* Phone Number Verification Page */}
        <View style={{width: Dimensions.get('window').widths,
height: 650,
borderRadius: 40,
backgroundColor: "#FFF",
alignItems: 'center', paddingTop: 75}}>
          <View style={{width: 191,
height: 191,borderRadius: 191,
backgroundColor: "rgba(0, 0, 0, 0.05)",justifyContent: 'center',
  alignItems: 'center'}}>
            <View><Svg
                width={103}
                height={103}
                viewBox="0 0 103 103"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <Path
                  d="M47.208 68.667a4.292 4.292 0 000 8.583h8.584a4.291 4.291 0 100-8.583h-8.584zM38.625 8.583A12.875 12.875 0 0025.75 21.458v60.084a12.875 12.875 0 0012.875 12.875h25.75A12.875 12.875 0 0077.25 81.542V21.458A12.875 12.875 0 0064.375 8.583h-25.75zm-4.292 12.875a4.292 4.292 0 014.292-4.291h25.75a4.292 4.292 0 014.292 4.291v60.084a4.292 4.292 0 01-4.292 4.291h-25.75a4.292 4.292 0 01-4.292-4.291V21.458z"
                  fill="#EC3229"
                />
              </Svg>
            </View>
          </View>
          <Text style={{ color: "rgba(26, 28, 31, 0.58)", textAlign: "center", fontSize: 17, fontFamily: "Poppins", lineHeight: 27, paddingTop: 30}}>Please enter the 6 digit code sent to{"\n"}+1 232 343 23543</Text>
          <View style={{ flexDirection: 'row', paddingTop: 30}}>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
            <View style={{width: 46, height: 49, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: "rgba(0, 0, 0, 0.28)", marginRight: 10}}></View>
          </View>
          <Text style={{ color: "#000", textAlign: "center", fontSize: 14, fontFamily: "Poppins", fontWeight: 500, lineHeight: 27, textDecorationLine: "underline", paddingTop: 30, paddingBottom: 30}}>Resend Code</Text>
        <LinearGradient colors={['#F26647', '#E91B1B']} style={{
      "borderRadius": 11,
      "backgroundColor": "linear-gradient(122deg,  0%,  100%)",
      "width": 319,
      "height": 58.748,
      "flexShrink": 0,
      justifyContent: 'center', //Centered vertically
      alignItems: 'center',
    }} start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}>
          <Svg
            width={50}
            height={19}
            viewBox="0 0 50 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <Path
              d="M7.895 14H5.933L.623 1.4H3.16l3.762 9.144L10.667 1.4h2.538L7.895 14zm14.377-3.852h-7.434c.168.612.498 1.11.99 1.494a2.862 2.862 0 001.746.558c.924 0 1.656-.33 2.196-.99l2.178.63a4.637 4.637 0 01-1.818 1.782c-.768.432-1.62.648-2.556.648-1.44 0-2.646-.468-3.618-1.404-.96-.96-1.44-2.142-1.44-3.546 0-1.416.468-2.592 1.404-3.528.948-.948 2.118-1.422 3.51-1.422s2.556.474 3.492 1.422c.948.948 1.422 2.124 1.422 3.528 0 .228-.024.504-.072.828zm-7.416-1.746h5.166a2.729 2.729 0 00-.99-1.422 2.66 2.66 0 00-1.638-.54c-.588 0-1.116.18-1.584.54-.468.36-.786.834-.954 1.422zM25.972 4.64v1.152c.648-.948 1.674-1.422 3.078-1.422v2.502a2.259 2.259 0 00-.918-.198c-.624 0-1.14.21-1.548.63-.408.408-.612.924-.612 1.548V14h-2.25V4.64h2.25zM32.528 14h-2.25V4.64h2.25V14zM31.394 3.812c-.408 0-.75-.138-1.026-.414a1.427 1.427 0 01-.396-1.026c0-.408.132-.744.396-1.008A1.393 1.393 0 0131.394.95c.408 0 .75.138 1.026.414.276.264.414.6.414 1.008 0 .408-.138.75-.414 1.026-.264.276-.606.414-1.026.414zm5.948-.036v.864h2.232v1.944h-2.232V14h-2.25V6.584H33.67V4.64h1.422V3.47c0-.852.306-1.56.918-2.124C36.646.782 37.414.5 38.314.5h1.26v2.142h-1.098c-.324 0-.594.108-.81.324a1.099 1.099 0 00-.324.81zm5.898 10.692l.252-.648-3.6-9.18h2.322l2.395 6.318 2.447-6.318h2.323l-4.23 10.584c-.397.984-.919 1.698-1.566 2.142-.648.456-1.489.684-2.52.684h-.36v-2.142h.36c1.067 0 1.793-.48 2.177-1.44z"
              fill="#fff"
            />
          </Svg>
        </LinearGradient>
        </View>
      </ScrollView>
    );
}