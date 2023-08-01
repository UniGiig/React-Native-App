import { Text, TextInput, View, StyleSheet, Pressable, Image, SafeAreaView, ScrollView} from "react-native";
import Svg, { Path, G, Rect, Circle, Defs, Pattern, Use, Ellipse, LinearGradient, Stop } from "react-native-svg"

import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete"; // npx expo install react-native-google-places-autocomplete

export default function ViewJob() {

    return (
     
        <SafeAreaView>

            <ScrollView>

                <View>
                    <Svg
                        width={35}
                        height={35}
                        viewBox="0 0 35 35"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"8%",marginTop:"10%"}}
                        >
                        <Rect x={0.5} y={0.5} width={34} height={34} rx={17} stroke="#000" />
                    </Svg>
                    <Svg
                        width={22}
                        height={21}
                        viewBox="0 0 22 21"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{position:"absolute",left:"9.3%",top:"63%"}}
                        >
                        <Path
                            d="M14.123 5.25l-5.25 5.25 5.25 5.25"
                            stroke="#000"
                            strokeWidth={2}
                        />
                    </Svg>

                </View>

                <Text style={{color:"rgba(0,0,0,0.75)",textAlign:"center",fontFamily:"Poppins",fontSize:21,fontStyle:"normal",fontWeight:700,lineHeight:31,marginTop:"-7%"}}>View Job</Text>

                <TextInput style={{width:289, color:"#000",fontFamily:"Poppins",fontSize:17,fontStyle:"normal",fontWeight:700,lineHeight:28,letterSpacing:-0.102,marginLeft:"12%",marginTop:"6%"}}>Help me to arrange party for my friend's birthday.</TextInput>

                <TextInput style={{color:"#000",fontFamily:"Poppins",fontSize:13,fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13,marginLeft:"12%",marginTop:"3%"}}>Expires in 4 hours</TextInput>

                <TextInput style={{fontFamily:"Poppins",fontSize:16,fontStyle:"normal",fontWeight:700,lineHeight:34,letterSpacing:0.16,color:"rgba(237.5, 64.5, 49, 1)",marginLeft:"12%",marginTop:"3%"}}>$45/hr</TextInput>

                <TextInput style={{color:"#000",fontFamily:"Poppins",fontSize:13,fontStyle:"normal",fontWeight:500,lineHeight:34,letterSpacing:0.13,marginLeft:"30%",marginTop:"-8.25%"}}>|    3 Hours</TextInput>

                <View style={{flexDirection:"row"}}>

                    <Svg
                            width={17}
                            height={17}
                            viewBox="0 0 17 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{marginLeft:"12%",marginTop:"5%"}}
                        >
                        <Path
                            d="M13.458 2.833h-1.416v-.708a.708.708 0 10-1.417 0v.708h-4.25v-.708a.708.708 0 00-1.417 0v.708H3.542a2.125 2.125 0 00-2.125 2.125v8.5a2.125 2.125 0 002.125 2.125h9.916a2.125 2.125 0 002.125-2.125v-8.5a2.125 2.125 0 00-2.125-2.125zm.709 10.625a.709.709 0 01-.709.709H3.542a.708.708 0 01-.709-.709V8.5h11.334v4.958zm0-6.375H2.833V4.958a.708.708 0 01.709-.708h1.416v.708a.708.708 0 101.417 0V4.25h4.25v.708a.708.708 0 101.417 0V4.25h1.416a.708.708 0 01.709.708v2.125z"
                            fill="#000"
                            />
                    </Svg>

                     <TextInput 
                        style={{
                            color:"#263238",
                            fontFamily:"Poppins",
                            fontSize:13,
                            fontStyle:"normal",
                            fontWeight:400,
                            lineHeight:34,
                            letterSpacing:0.13,
                            marginLeft:"19%",
                            marginTop:"-6.25%"}}
                            >Thursday June 19,2023</TextInput>
                            </View>



                <View style={{flexDirection:"row"}}>


                     
                    <Svg
                        width={19}
                        height={19}
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginTop:"-6%",marginLeft:"59%"}}
                        >
                        <Path
                            d="M9.5 17.417a7.917 7.917 0 110-15.833 7.917 7.917 0 010 15.833zm0-1.584a6.333 6.333 0 100-12.666 6.333 6.333 0 000 12.666zm.792-6.333h3.166v1.583h-4.75V5.542h1.584V9.5z"
                            fill="#000"
                        />
                    </Svg>
                     
                    <TextInput 
                        style={{
                            color:"#263238",
                            fontFamily:"Poppins",
                            fontSize:13,
                            fontStyle:"normal",
                            fontWeight:400,
                            lineHeight:34,
                            letterSpacing:0.13,
                            marginLeft:"66.25%",
                            marginTop:"-6.75%"}}
                            >09:00 AM PDT</TextInput>

</View>
                    
                    <Svg
                        width={19}
                        height={19}
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{marginLeft:"12%",marginTop:"3.5%"}}
                        >
                            
                        <Path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M14.14 2.504l.127.043.951.316c.367.123.689.23.943.349.276.128.528.293.721.561.194.268.27.56.305.861.032.28.032.619.032 1.006v6.501c0 .553 0 1.019-.043 1.388-.044.383-.144.761-.423 1.067a1.781 1.781 0 01-.591.426c-.378.168-.769.142-1.146.064-.365-.076-.806-.223-1.33-.398l-.034-.011c-.887-.296-1.192-.388-1.486-.378a1.78 1.78 0 00-.35.047c-.287.067-.556.236-1.334.755l-1.094.73-.111.074c-.841.56-1.425.95-2.11 1.042-.682.092-1.349-.13-2.307-.451l-.127-.042-.951-.317c-.367-.122-.689-.23-.943-.348-.276-.128-.528-.293-.721-.562-.193-.268-.27-.559-.305-.861-.032-.28-.032-.618-.032-1.005V6.86c0-.554 0-1.02.043-1.388.044-.383.144-.762.424-1.067.165-.181.366-.326.59-.426.379-.169.77-.143 1.146-.064.365.075.806.223 1.33.398l.034.011c.887.295 1.192.388 1.487.378a1.78 1.78 0 00.349-.047c.287-.068.556-.238 1.334-.755l1.094-.73.111-.075c.841-.56 1.425-.95 2.108-1.041.684-.092 1.351.13 2.309.45zm-1.671.747v9.875c.424.046.87.195 1.459.39l.099.034c.567.19.943.314 1.23.374.283.058.378.032.422.013a.596.596 0 00.197-.142c.032-.035.087-.118.12-.404.034-.291.035-.688.035-1.286V5.671c0-.428 0-.697-.023-.901-.023-.19-.057-.26-.09-.303-.03-.042-.085-.099-.257-.179-.187-.087-.444-.172-.847-.308l-.923-.307c-.702-.234-1.118-.367-1.422-.422zM11.28 13.268V3.51c-.246.143-.562.35-1.01.648l-1.094.73-.087.058c-.545.364-.95.634-1.371.786v9.759c.246-.143.562-.35 1.01-.649l1.094-.729.087-.058c.545-.364.95-.635 1.371-.787zm-4.75 2.482V5.874c-.424-.046-.87-.195-1.459-.39l-.099-.034c-.567-.19-.943-.314-1.232-.374-.28-.058-.376-.032-.42-.013a.594.594 0 00-.197.142c-.032.034-.087.117-.12.403-.034.291-.035.689-.035 1.287v6.434c0 .428 0 .697.024.901.022.19.057.26.088.303.031.042.086.099.258.178.187.088.444.173.847.309l.923.307c.702.233 1.117.366 1.422.422v.001z"
                            fill="#000"
                        />
                    </Svg>
                    
                    <TextInput style={{color:"#263238",fontFamily:"Poppins",fontSize:13,fontStyle:"normal",fontWeight:400,lineHeight:34,letterSpacing:0.13,marginLeft:"19.5%",marginTop:"-6.5%"}}>45 street XYZ, London</TextInput> 

                    {/* <Text style={{width:319,height:189,color:"rgba(0,0,0,0.91)",fontFamily:"Poppins",fontSize:14,fontStyle:"normal",fontWeight:400,lineHeight:24,letterSpacing:-0.084,marginLeft:"12%",marginTop:"3%"}}>Lorem ipsum dolor sit amet consectetur. Cim viverra turpis elementum curabitur cursus sed vitae sed viverra. Molestie in viverra senectus sodales enim. Molestie est eu leo urna arcu gravida. Morbi adipiscing feugiat diam sed et adipiscing. Aenean nunc scelerisque tellus neque felis. Mattis suscipit habitant pellentesque mauris.</Text> */}
                    <TextInput style={{width:319,height:189,color:"rgba(0,0,0,0.91)",fontFamily:"Poppins",fontSize:14,fontStyle:"normal",fontWeight:400,lineHeight:24,letterSpacing:-0.084,marginLeft:"12%",marginTop:"3%"}}>Lorem ipsum dolor sit amet consectetur. Cim viverra turpis elementum curabitur cursus sed vitae sed viverra. Molestie in viverra senectus sodales enim. Molestie est eu leo urna arcu gravida. Morbi adipiscing feugiat diam sed et adipiscing. Aenean nunc scelerisque tellus neque felis. Mattis suscipit habitant pellentesque mauris.</TextInput>


                    <View style={{width:319,height:58.748,borderRadius:11,backgroundColor:"rgba(237.5, 64.5, 49, 1)",alignSelf:"center"}}>
                        <Text style={{color:"#FFF",textAlign:"center",fontFamily:"Mazzard",fontSize:18,fontStyle:"normal",fontWeight:700,marginTop:"5%"}}>Update</Text>
                    </View>

            </ScrollView>

        </SafeAreaView>
    )
    
}