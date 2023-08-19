import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { GIG_LIST } from "../actionType";

export const getData = (token) => async (dispatch) => {
    apis.getApiCall(endpoints.client.myGigs, '', token, data => {
        const modifiedData = data.data.map(item => ({
            ...item,
            location: item.address,
            posted: new Date(item.createdAt),
            // Simulate 5 day expiry
            expiry: new Date((new Date(item.createdAt)).getTime() + 1000 * 60 * 60 * 24 * 15),
        })).filter((item) => item.status === "pending").sort((a, b) => b.posted - a.posted)
  
        dispatch({
            type: GIG_LIST,
            list: Array.from(modifiedData),
          });
    }, (error) => { 

    })
  };