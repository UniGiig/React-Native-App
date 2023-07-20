import * as React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, View } from 'react-native';
import dayjs from 'dayjs';
import Color from './Color';
import { TIME_FORMAT } from './Constant';
import { StylePropType } from './utils';
import { useChatContext } from './GiftedChatContext';
import * as Font from "expo-font";
import Svg, { G, Path } from "react-native-svg";
const { containerStyle } = StyleSheet.create({
    containerStyle: {
        marginLeft: 10,
        marginRight: 10,
        marginBottom: 5,
    },
});
const { textStyle } = StyleSheet.create({
    textStyle: {
        fontSize: 10,
        backgroundColor: 'transparent',
        textAlign: 'right',
    },
});
const styles = {
    left: StyleSheet.create({
        container: {
            ...containerStyle,
        },
        text: {
            color: Color.timeTextColor,
            ...textStyle,
            fontFamily: "Sk-Modernist"
        },
    }),
    right: StyleSheet.create({
        container: {
            ...containerStyle,
            flexDirection: "row"
        },
        text: {
            color: Color.white,
            ...textStyle,
        },
    }),
};
export function Time({ position = 'left', containerStyle, currentMessage, timeFormat = TIME_FORMAT, timeTextStyle, }) {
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
    if (currentMessage == null) {
        return null;
    }

    if (!isReady) {
        return null;
    }

    if (position !== "left") {
        extraElement = <Svg style={{aspectRatio: 0.5, marginTop: -15, marginLeft: 5, marginBottom: -10}} width={20} height={21} viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg"><G fill={currentMessage.read ? "#F0615A" : "#6e6e6e"}><Path d="M14.894 7.052a.811.811 0 10-1.148-1.147l-7.539 7.54-3.483-3.483a.811.811 0 00-1.147 1.147l4.056 4.056a.811.811 0 001.148 0l8.113-8.113zM18.95 7.052a.811.811 0 00-1.147-1.147l-7.543 7.543a.811.811 0 00-1.077 1.21l.507.507a.811.811 0 001.147 0l8.113-8.113z" /><Path d="M7.288 10.469l-.507-.507a.811.811 0 00-1.148 1.147l.508.507a.811.811 0 001.147-1.147z" /></G></Svg>
    } else {
        extraElement = null;
    }

    return (<View style={[
            styles[position].container,
            containerStyle && containerStyle[position],
        ]}>
        <Text style={[
                styles[position].text,
                timeTextStyle && timeTextStyle[position],
            ]}>
            {dayjs(currentMessage.createdAt).locale(getLocale()).format(timeFormat)}
        </Text>
        {extraElement}
    </View>);
}
Time.propTypes = {
    position: PropTypes.oneOf(['left', 'right']),
    currentMessage: PropTypes.object,
    containerStyle: PropTypes.shape({
        left: StylePropType,
        right: StylePropType,
    }),
    timeFormat: PropTypes.string,
    timeTextStyle: PropTypes.shape({
        left: StylePropType,
        right: StylePropType,
    }),
};
//# sourceMappingURL=Time.js.map