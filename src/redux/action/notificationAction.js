// @ts-check
import Toast from "react-native-root-toast";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { appLoader } from "../reducers/authReducer";
import { setData } from "../reducers/notificationReducer";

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
                dispatch(setData(data.data.data.notificationList.data));
                console.log(
                    JSON.stringify(data.data.data.notificationList.data)
                );
            },
            error => {
                dispatch(appLoader(false));
                // Toast.show(error, {
                //     duration: Toast.durations.LONG,
                // });
            }
        );
    };
