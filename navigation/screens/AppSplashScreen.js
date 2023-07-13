import * as React from "react";
import { View, Image, ActivityIndicator, StatusBar } from "react-native";
import * as Font from "expo-font";

export default function AppSplashScreen({navigation, route}) {
    const [isReady, setIsReady] = React.useState(false);

    React.useEffect(() => {
        const loadDependencies = async () => {
            await Font.loadAsync({
                "MazzardRegular": require("./assets/MazzardRegular.otf"),
                "MazzardBold1": require("./assets/MazzardBold1.otf"),
                "MazzardBold2": require("./assets/MazzardBold2.otf"),
                "MazzardBold3": require("./assets/MazzardBold3.otf"),
                "PoppinsRegular": require("./assets/PoppinsRegular.ttf"),
                "PoppinsBold": require("./assets/PoppinsBold.ttf")
            });
            setIsReady(true);
        };
        loadDependencies();
    }, []);

    React.useEffect(() => {
        const timer = setTimeout(() => {
            navigation.navigate("WhoAreYouScreen");
        }, 1500);
        return () => clearTimeout(timer);
    }, [navigation]);

    if (!isReady) {
        return null;
    }
    
    return (
        <>
            <StatusBar barStyle={"dark-content"} />
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <Image source={require("./assets/unigiig_logo_small.png")} style={{width: 131, height: 145}}></Image>
            </View>
            <View style={{bottom: 100, alignItems: "center"}}>
                <ActivityIndicator size="small" color="#EE4C37" />
            </View>
        </>
    );
}