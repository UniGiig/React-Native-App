// @ts-check
import Toast from "react-native-root-toast";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { appLoader } from "../reducers/authReducer";
import { setData, setUnreadCount } from "../reducers/notificationReducer";

export const makeGetNotificationAPIRequest =
    isLoading => (dispatch, getState) => {
        const token = getState().auth.token;
        dispatch(appLoader(isLoading));

        apis.getApiCall(
            endpoints.shared.notification,
            "",
            token,
            data => {
                dispatch(appLoader(false));
                dispatch(setData(data.data.data.notificationList?.data));
                dispatch(setUnreadCount(data.data.data?.unreadNotifications));
            },
            error => {
                dispatch(appLoader(false));
                // Toast.show(error, {
                //     duration: Toast.durations.LONG,
                // });
            }
        );
    };

export const readNotificationAPIRequest =
    notificationId => (dispatch, getState) => {
        const token = getState().auth.token;
        dispatch(appLoader(true));
        apis.putApiCall(
            endpoints.shared.readNotification,
            { notificationId },
            token,
            data => {
                dispatch(makeGetNotificationAPIRequest(false));
                dispatch(appLoader(false));
            },
            error => {
                dispatch(appLoader(false));
            }
        );
    };
