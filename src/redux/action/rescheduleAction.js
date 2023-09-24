import Toast from "react-native-root-toast";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { appLoader } from "../reducers/authReducer";
import { setData } from "../reducers/notificationReducer";

export const makeRescheduleAPIRequest =
    params => (dispatch, getState) => {
        const token = getState().auth.token;
        dispatch(appLoader(true));

        apis.postApiCall(
            endpoints.client.reschedule,
            params,
            token,
            data => {
                dispatch(appLoader(false));
               
                
            },
            error => {
                dispatch(appLoader(false));
                Toast.show(error, {
                    duration: Toast.durations.LONG,
                });
            }
        );
    };
