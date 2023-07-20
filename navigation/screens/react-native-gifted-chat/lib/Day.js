import * as React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, View, } from 'react-native';
import dayjs from 'dayjs';
import Color from './Color';
import { StylePropType, isSameDay } from './utils';
import { DATE_FORMAT } from './Constant';
import { useChatContext } from './GiftedChatContext';
import * as Font from "expo-font";
const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 5,
        marginBottom: 10,
    },
    text: {
        backgroundColor: Color.backgroundTransparent,
        color: 'rgba(0, 0, 0, 0.70)',
        fontSize: 12,
        fontWeight: '400',
        fontFamily: "Sk-Modernist"
    },
});
export function Day({ dateFormat = DATE_FORMAT, currentMessage, previousMessage, containerStyle, wrapperStyle, textStyle, }) {
    const [isReady, setIsReady] = React.useState(false);

    React.useEffect(() => {
        const loadDependencies = async () => {
            await Font.loadAsync({
                "MazzardRegular": require("../../assets/MazzardRegular.otf"),
                "MazzardBold1": require("../../assets/MazzardBold1.otf"),
                "MazzardBold2": require("../../assets/MazzardBold2.otf"),
                "MazzardBold3": require("../../assets/MazzardBold3.otf"),
                "PoppinsRegular": require("../../assets/PoppinsRegular.ttf"),
                "PoppinsBold": require("../../assets/PoppinsBold.ttf"),
                "Sk-Modernist": require("../../assets/Sk-Modernist-Regular.otf")
            });
            setIsReady(true);
        };
        loadDependencies();
    }, []);
    const { getLocale } = useChatContext();
    if (currentMessage == null || isSameDay(currentMessage, previousMessage)) {
        return null;
    }
    if (!isReady) {
        return null;
    }
    return (<View style={[styles.container, containerStyle]}>
      <View style={{...wrapperStyle, flexDirection: "row", 
    alignItems: 'center',
    justifyContent: 'center',}}>
        <View style={{ marginLeft: 10, marginRight: 10, flex: 1, height: 1, backgroundColor: '#E8E6EA' }}></View>
        <Text style={[styles.text, textStyle]}>
          {dayjs(currentMessage.createdAt)
            .locale(getLocale())
            .format(dateFormat)}
        </Text>
        <View style={{ marginLeft: 10, marginRight: 10, flex: 1, height: 1, backgroundColor: '#E8E6EA' }}></View>
      </View>
    </View>);
}
Day.propTypes = {
    currentMessage: PropTypes.object,
    previousMessage: PropTypes.object,
    nextMessage: PropTypes.object,
    inverted: PropTypes.bool,
    containerStyle: StylePropType,
    wrapperStyle: StylePropType,
    textStyle: StylePropType,
    dateFormat: PropTypes.string,
};
//# sourceMappingURL=Day.js.maps