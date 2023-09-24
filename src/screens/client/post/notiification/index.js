import React, { useCallback, useEffect, useState } from "react";
import { View, Image, Text, FlatList } from "react-native";
import { useDispatch } from "react-redux";
import { TouchableOpacity } from "../../../../components/TouchableOpacity";
import { moderateScale, verticalScale } from "../../../../constants/responsive";
import styles from "./styles";
import useSelect from "./selector";
import Loader from "../../../../components/loader";
import { appLoader } from "../../../../redux/reducers/authReducer";
import { makeGetNotificationAPIRequest as makeGetNotificationAPIRequest } from "../../../../redux/action/notificationAction";
import RenderItem from "./renderItem";

const Notification = props => {
    const { notificationList, loader } = useSelect();
    const [isRefresh, setRefresh] = useState(false);
    const dispatch = useDispatch();
    useEffect(() => {
        getNotificationData();
    }, []);

    function getNotificationData() {
        dispatch(makeGetNotificationAPIRequest(true));
    }
    function goBack() {
        props.navigation.goBack();
    }
    const renderHeader = useCallback(() => {
        return (
            <View style={styles.headerContainer}>
                <TouchableOpacity
                    onPress={goBack}
                    style={styles.backButtonContainer}
                >
                    <Image
                        style={styles.backButtomImageStyle}
                        resizeMode="contain"
                        source={require("../../../../../assets/_ic_back.png")}
                    />
                </TouchableOpacity>
                <Text style={styles.textStyle}>{"Notification"}</Text>
                <View style={styles.backButtonContainer2} />
            </View>
        );
    });
    function onRefresh() {
        setRefresh(true);
        dispatch(makeGetNotificationAPIRequest(false));
        setRefresh(false);
    }
    const renderItem = useCallback(({ item, index }) => {
        return <RenderItem item={item} index={index} />;
    }, []);
    return (
        <View style={{ flex: 1 }}>
            {renderHeader()}
            <FlatList
                style={{ flexGrow: 1 }}
                refreshing={isRefresh}
                onRefresh={onRefresh}
                data={notificationList}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: verticalScale(50) }}
                keyExtractor={item => item.key} // Specify a unique key for each item
            />
            <Loader />
        </View>
    );
};

export default Notification;
