import React, { useCallback, useEffect, useState } from "react";
import { View, Image, Text, FlatList } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { TouchableOpacity } from "../../../../components/TouchableOpacity";
import { verticalScale } from "../../../../constants/responsive";
import styles from "./styles";
import useSelect from "./selector";
import Loader from "../../../../components/loader";
import {
    makeGetNotificationAPIRequest,
    readNotificationAPIRequest,
} from "../../../../redux/action/notificationAction";
import RenderItem from "./renderItem";
import apis from "../../../../api_services/apis";
import { endpoints } from "../../../../api_services/endpoints";
import { setData } from "../../../../redux/reducers/notificationReducer";

const Notification = props => {
    const { notificationList, totalRecord } = useSelect();
    const [isRefresh, setRefresh] = useState(false);
    const [pageNumber, setPageNumber] = useState(1);

    const dispatch = useDispatch();
    const token = useSelector(state => state.auth.token);

    useEffect(() => {
        getNotificationData();
    }, []);

    function getNotificationData() {
        setPageNumber(1);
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
    }, []);
    function onRefresh() {
        setRefresh(true);
        setPageNumber(1);
        dispatch(makeGetNotificationAPIRequest(false));
        setRefresh(false);
    }

    const handleFetchMore = async () => {
        setRefresh(true);
        if (totalRecord <= notificationList?.length) {
            setRefresh(false);
            return;
        }
        if (totalRecord > notificationList?.length) {
            try {
                apis.getApiCall(
                    `${endpoints.shared.notification}?pageNo=${
                        pageNumber + 1
                    }&limit=20`,
                    "",
                    token,
                    data => {
                        setRefresh(false);
                        setPageNumber(pageNumber + 1);
                        dispatch(
                            setData([
                                ...notificationList,
                                ...data.data.data.notificationList?.data,
                            ])
                        );
                    },
                    error => {
                        setRefresh(false);
                    }
                );
            } catch (e) {
                setRefresh(false);
                console.log("error", e);
            }
        }
    };
    const handleReadNotification = item => {
        if (!item?.isRead) {
            const updatedNotificationList = notificationList?.map(val => {
                if (val?._id === item?._id) {
                    return {
                        ...val,
                        isRead: true,
                    };
                }
                return val;
            });
            dispatch(setData(updatedNotificationList));
            dispatch(readNotificationAPIRequest(item?._id));
        }
    };
    const renderItem = ({ item }) => {
        return (
            <RenderItem
                item={item}
                handleReadNotification={() => handleReadNotification(item)}
            />
        );
    };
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
                keyExtractor={item => item._id} // Specify a unique key for each item
                onEndReached={handleFetchMore}
                onEndReachedThreshold={0.1}
            />
            <Loader />
        </View>
    );
};

export default Notification;
