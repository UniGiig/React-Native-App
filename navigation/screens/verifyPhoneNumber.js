// import * as React from "react";
import { View, Text, Image, TextInput, TouchableOpacity, Pressable, StatusBar, KeyboardAvoidingView, Dimensions, Keyboard } from "react-native";
// import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
// import { LinearGradient } from "expo-linear-gradient";
// import Svg, { Path, Circle } from "react-native-svg";
// import { BlurView } from "expo-blur";
// import * as Font from "expo-font";

// export default function StudentSignUp({navigation, route}) {
//     const [isReady, setIsReady] = React.useState(false);

//     React.useEffect(() => {
//         const loadDependencies = async () => {
//             await Font.loadAsync({
//                 "MazzardRegular": require("./assets/MazzardRegular.otf"),
//                 "MazzardBold1": require("./assets/MazzardBold1.otf"),
//                 "MazzardBold2": require("./assets/MazzardBold2.otf"),
//                 "MazzardBold3": require("./assets/MazzardBold3.otf"),
//                 "PoppinsRegular": require("./assets/PoppinsRegular.ttf"),
//                 "PoppinsBold": require("./assets/PoppinsBold.ttf")
//             });
//             setIsReady(true);
//         };
//         loadDependencies();
//     }, []);

//     const [isChecked, setIsChecked] = React.useState(false);
//     const [email, setEmail] = React.useState("");
//     const [password, setPassword] = React.useState("");
//     const [errorText, setErrorText] = React.useState("");
//     const [showError, setShowError] = React.useState("none");
//     const [blurDisplay, setBlurDisplay] = React.useState(-999999);
//     const [bottomSheetOpen, setBottomSheetOpen] = React.useState(false);
//     const [jwt, setJwt] = React.useState("");
//     const [otp, setOtp] = React.useState("");

//     async function handleStudentSignUp(e) {
//         sheetRef.current?.snapToIndex(0);
//         setBlurDisplay(999999);
//     }

//     async function submitOTP(e) {
//         var req = await fetch("http://35.175.139.115:4300/api/v1/user/email/verify", {
//             method: "POST",
//             headers: {
//                 "Accept": "application/json",
//                 "Content-Type": "application/json",
//                 "Authorization": "Bearer " + jwt,
//             },
//             body: JSON.stringify({email, "otp": Number(otp)}),
//         });
//         console.log(await req.json());
//         navigation.navigate("StudentSignUp2", {jwt});
//     }

//     const sheetRef = React.useRef(null);
//     const snapPoints = React.useMemo(() => [650, "90%"], []);

//     Keyboard.addListener("keyboardDidShow", () => {
//         if (bottomSheetOpen) {
//             sheetRef.current?.snapToIndex(1);
//         }
//     });

//     Keyboard.addListener("keyboardDidHide", () => {
//         if (bottomSheetOpen) {
//             sheetRef.current?.snapToIndex(0);
//         }
//     });

//     function onBottomSheetChange(index) {
//         if (index > -1) {
//             setBottomSheetOpen(true);
//             setBlurDisplay(999999);
//         } else {
//             setBottomSheetOpen(false);
//             setBlurDisplay(-999999);
//         }
//     }

//     if (!isReady) {
//         return null;
//     }
// }

export default function StudentSignUp({navigation, route}) {
    return (
        <Text>hi</Text>
    );
}