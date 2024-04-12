import { Dimensions, PixelRatio, StatusBar } from "react-native";
import constants from "./constants";

import { isIphoneX } from "react-native-iphone-x-helper";
const { width, height } = Dimensions.get("window");
const guidelineBaseWidth = 350;
const guidelineBaseHeight = 670;
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
const fontScale = Dimensions.get("window").fontScale;
const scale = (size: number) => (width / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;
const moderateScale = (size: number, factor = 0.5) =>
    size + (scale(size) - size) * factor;
function wp(widthPercent: string) {
    const screenWidth = width;
    const elemWidth = parseFloat(widthPercent);
    return PixelRatio.roundToNearestPixel((screenWidth * elemWidth) / 100);
}
function hp(heightPercent: string) {
    const screenHeight = height;
    const elemHeight = parseFloat(heightPercent);
    return PixelRatio.roundToNearestPixel((screenHeight * elemHeight) / 100);
}

function fontSize(fontSize: number, standardScreenHeight = 680) {
    const { height, width } = Dimensions.get("window");
    const standardLength = width > height ? width : height;
    const offset =
        width > height ? 0 : constants.isIOS ? 78 : StatusBar.currentHeight;
    const deviceHeight =
        isIphoneX() || !constants.isIOS
            ? standardLength - offset
            : standardLength;
    const heightPercent = (fontSize * deviceHeight) / standardScreenHeight;
    return Math.round(heightPercent - 0.7);
}
export {
    wp,
    hp,
    scale,
    fontSize,
    verticalScale,
    moderateScale,
    windowHeight,
    windowWidth,
    fontScale,
};
