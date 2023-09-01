import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { gigList } from "../reducers/clientHomeReducer";

export const getDataParsed = () => (dispatch, getState) => {
    const token = getState().auth.token;
    apis.getApiCall(endpoints.client.myGigs, '', token, data => {
        const modifiedData = data.data.map(item => ({
            ...item,
            location: item.address,
            posted: new Date(item.createdAt),
            // Simulate 5 day expiry
            expiry: new Date((new Date(item.createdAt)).getTime() + 1000 * 60 * 60 * 24 * 15),
        })).filter((item) => item.status === "pending").sort((a, b) => b.posted - a.posted)

        dispatch(gigList(Array.from(modifiedData)))
    }, e=>e)
};

export const getData = () => (dispatch, getState) => {
    apis.getApiCall(
        endpoints.client.myGigs, 
        '', 
        getState().auth.token, 
        data => dispatch(gigList(data.data)),
        e => e
    )
};
