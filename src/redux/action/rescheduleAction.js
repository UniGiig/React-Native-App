import Toast from "react-native-root-toast";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { appLoader } from "../reducers/authReducer";



export const makeRescheduleAPIRequest =
    (params,sccussCallBack) => (dispatch, getState) => {
        const token = getState().auth.token;
        dispatch(appLoader(true));
        apis.postApiCall(
            endpoints.client.reschedule,
            params,
            token,
            data => {
                Toast.show("Your gig reschedule scussfully done . ", {
                    duration: Toast.durations.LONG,
                });
                dispatch(appLoader(false));
                sccussCallBack()
            },
            error => {
                dispatch(appLoader(false));
                // Toast.show(error, {
                //     duration: Toast.durations.LONG,
                // });
            }
        );
    };
