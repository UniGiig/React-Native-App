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
import {
    replaceHomeGigs,
    replacePastGigs as replacePastGigsClient,
} from "../../../../redux/reducers/clientDataReducer";
import {
    replaceOtherGigs,
    replacePastGigs,
    replacePendingGigs,
    replaceScheduledGigs,
} from "../../../../redux/reducers/studentDataReducer";
import { appLoader } from "../../../../redux/reducers/authReducer";

const Notification = ({ navigation }) => {
    const dispatch = useDispatch();
    const { notificationList, totalRecord } = useSelect();
    const { homeActiveGigs } = useSelector(state => state.clientData);
    const token = useSelector(state => state.auth.token);
    const isClientUser = useSelector(state => state.auth.isClient);
    const userId = useSelector(state => state.auth.tokenData._id);
    const [isRefresh, setRefresh] = useState(false);
    const [pageNumber, setPageNumber] = useState(1);

    useEffect(() => {
        getNotificationData();
    }, []);

    function getNotificationData() {
        setPageNumber(1);
        dispatch(makeGetNotificationAPIRequest(true));
    }
    function goBack() {
        navigation.goBack();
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
        navigateToGig(item);
    };
    const renderItem = ({ item }) => {
        return (
            <RenderItem
                item={item}
                handleReadNotification={() => handleReadNotification(item)}
            />
        );
    };

    const navigateToGig = async response => {
        const data_ = {
            notificationType: response?.notificationType,
            gigId: response?.otherData?.gigId,
        };
        switch (data_?.notificationType) {
            case "gigCreated":
                onNewGig(data_);
                break;
            case "gigApplied":
                gigApplied(data_);
                break;
            case "studentHired":
                onStudentHired(data_);
                break;
            case "gigCompleted":
                onGigComplete(data_);
                break;
            case "gigCancelled":
                onGigCancelled(data_);
                break;
            case "gigRescheduled":
                onStudentHired(data_);
                break;
            case "gigRated":
                gigRated();
                break;

            default:
                break;
        }
    };

    const onNewGig = async gigData => {
        console.log(token);
        if (isClientUser) {
            const gig = homeActiveGigs?.find(item => {
                return item?._id === gigData?.gigId;
            });
            if (gig?._id) {
                navigation.navigate("ViewGigClient", {
                    gigId: gig._id,
                    gigData: JSON.parse(JSON.stringify(gig)),
                });
            }
        } else {
            dispatch(appLoader(true));
            apis.getApiCall(
                "/gig/",
                "",
                token,
                res => {
                    dispatch(appLoader(false));
                    if (res.data.data.activeGigs?.data?.length) {
                        const gig = res?.data?.data?.activeGigs?.data?.find(
                            item => {
                                return item?._id === gigData?.gigId;
                            }
                        );
                        dispatch(replaceOtherGigs(res.data.data));
                        if (gig?._id) {
                            navigation.navigate("Home Stack", {
                                screen: "ViewGigStudent",
                                params: JSON.stringify(gig),
                                initial: false,
                            });
                        }
                    }
                },
                () => {
                    dispatch(appLoader(false));
                }
            );
        }
    };

    const gigApplied = async gigData => {
        if (isClientUser) {
            dispatch(appLoader(true));
            apis.getApiCall(
                "/gig/client/home",
                "",
                token,
                res => {
                    dispatch(appLoader(false));
                    dispatch(replaceHomeGigs(res?.data?.data));
                    const gig = res?.data?.data?.activeGigs?.data?.find(
                        item => {
                            return item?._id === gigData?.gigId;
                        }
                    );
                    if (gig?._id) {
                        navigation.navigate("Home Stack", {
                            screen: "Applicants Screen",
                            params: {
                                gigId: gig._id,
                                gigTitle: gig.title,
                            },
                            initial: false,
                        });
                    }
                },
                () => {
                    dispatch(appLoader(false));
                }
            );
        } else {
            dispatch(appLoader(true));
            apis.getApiCall(
                "/gig/requests",
                "",
                token,
                res => {
                    dispatch(appLoader(false));
                    dispatch(replacePendingGigs(res?.data?.data?.data));
                    navigation.navigate("Gigs Stack", {
                        screen: "My Gigs",
                        params: { isFromNotification: true },
                        initial: false,
                    });
                },
                () => {
                    dispatch(appLoader(false));
                }
            );
        }
    };

    const onStudentHired = async gigData => {
        if (!isClientUser) {
            dispatch(appLoader(true));
            apis.getApiCall(
                "/gig/scheduled",
                "",
                token,
                res => {
                    dispatch(appLoader(false));
                    if (res.data.data.data?.length) {
                        const gig = res?.data.data.data?.find(item => {
                            return item?._id === gigData?.gigId;
                        });
                        dispatch(replaceScheduledGigs(res.data.data.data));
                        navigation.navigate("Gigs Stack", {
                            screen: "My Gigs",
                            params: {},
                            initial: false,
                        });
                    }
                },
                () => {
                    dispatch(appLoader(false));
                }
            );
        }
    };

    const onGigComplete = async gigData => {
        if (!isClientUser) {
            dispatch(appLoader(true));
            apis.getApiCall(
                "/gig/past",
                "",
                token,
                res => {
                    dispatch(appLoader(false));
                    if (res.data.data.data.length) {
                        const gig = res?.data.data.data?.find(item => {
                            return item?._id === gigData?.gigId;
                        });
                        dispatch(replacePastGigs(res?.data.data.data));
                        if (gig?._id) {
                            navigation.navigate("Gigs Stack", {
                                screen: "ViewGigStudent",
                                params: JSON.stringify(gig),
                                initial: false,
                            });
                        } else {
                            navigation.navigate("Gigs Stack", {
                                screen: "My Gigs",
                                params: { isFromNotificationforPast: true },
                                initial: false,
                            });
                        }
                    }
                },
                () => {
                    dispatch(appLoader(false));
                }
            );
        } else {
            dispatch(appLoader(true));
            apis.getApiCall(
                "/gig/past",
                "",
                token,
                res => {
                    dispatch(appLoader(false));
                    if (res.data.data.data.length) {
                        const gig = res?.data.data.data?.find(item => {
                            return item?._id === gigData?.body?.gigId;
                        });
                        dispatch(replacePastGigsClient(res?.data.data.data));
                        if (gig?._id) {
                            navigation.navigate("My Gigs Stack", {
                                screen: "ViewGigClient",
                                params: { gigId: gig?._id, gigData: gig },
                                initial: false,
                            });
                        }
                    }
                },
                () => {
                    dispatch(appLoader(false));
                }
            );
        }
    };

    const onGigCancelled = async gigData => {
        if (!isClientUser) {
            dispatch(appLoader(true));
            apis.getApiCall(
                "/gig/past",
                "",
                token,
                res => {
                    dispatch(appLoader(false));
                    if (res.data.data.data.length) {
                        const gig = res?.data.data.data?.find(item => {
                            return item?._id === gigData?.gigId;
                        });
                        dispatch(replacePastGigs(res?.data.data.data));
                        if (gig?._id) {
                            navigation.navigate("Gigs Stack", {
                                screen: "ViewGigStudent",
                                params: JSON.stringify(gig),
                                initial: false,
                            });
                        } else {
                            navigation.navigate("Gigs Stack", {
                                screen: "My Gigs",
                                params: { isFromNotificationforPast: true },
                                initial: false,
                            });
                        }
                    }
                },
                () => {
                    dispatch(appLoader(false));
                }
            );
        } else {
            dispatch(appLoader(true));
            apis.getApiCall(
                "/gig/past",
                "",
                token,
                res => {
                    dispatch(appLoader(false));
                    if (res.data.data.data.length) {
                        const gig = res?.data.data.data?.find(item => {
                            return item?._id === gigData?.body?.gigId;
                        });
                        dispatch(replacePastGigsClient(res?.data.data.data));
                        if (gig?._id) {
                            navigation.navigate("My Gigs Stack", {
                                screen: "ViewGigClient",
                                params: { gigId: gig?._id, gigData: gig },
                                initial: false,
                            });
                        }
                    }
                },
                () => {
                    dispatch(appLoader(false));
                }
            );
        }
    };

    const gigRated = async () => {
        navigation.navigate("Settings Stack", {
            screen: "My Profile",
            params: { userId: userId },
            initial: false,
        });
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
