import apis from "../api_services/apis";
import { endpoints } from "../api_services/endpoints";
import { updateStatus } from "../redux/reducers/authReducer";

export function validateUserSetup(nav, navigation, authData, dispatch) {
    if (authData.status !== "active") {
        apis.getApiCall(endpoints.userSetup, "", authData.token, data => {
            // I just love data!
            if (data.data.data === true) {
                dispatch(updateStatus("active"))
                return navigation.navigate(nav.route, nav.data);
            } else {
                dispatch(updateStatus("inactive"))
                navigation.navigate("Set Up 1", nav)
            }
        }, ()=>{})
    } else {
        navigation.navigate(nav.route, nav.data)
    }
}

export const chat = (gigId, userId, gigTitle, userName) => ({
    route: "Inbox Stack",
    data: {
        screen: "Chat",
        params: {
            gigId,
            userId,
            gigTitle,
            userName
        },
        initial: false,
    }
})

export const apply = gigId => ({
    route: "Apply",
    data: gigId
})