// @ts-check
import { createSlice } from "@reduxjs/toolkit";
import apis from "../../api_services/apis";
import constants from "../../constants/constants";
import { setToken } from "./authReducer";
import { basicEndpoints } from "../../api_services/endpoints";
import Toast from "react-native-root-toast";

const initialState = {
  phoneNumber: '',
  countryCode: '',
  email: ''
};

export const otpDataSlice = createSlice({
    name: 'login',
    initialState,
    reducers: {
        enterPhone: (state, action) => {
            state.phoneNumber = action.payload.phoneNumber.toString()
            state.countryCode = action.payload.countryCode.toString()
        },
        enterEmail: (state, action) => {
            state.email = action.payload.toString().toLowerCase()
        },
        clearSlice: () => initialState
    }
})

export const { enterPhone, enterEmail, clearSlice } = otpDataSlice.actions

export default otpDataSlice.reducer

/**
 * Success callback for the api call
 * 
 * @callback successCallback
 * @param {Object} data
 */

/**
 * Failure callback for the api call
 * 
 * @callback failureCallback
 * @param {String} formattedMessage
 */

/**
 * Send an API Post request and then dispatch the action
 * 
 * @param {Object} param0
 * @param {String} param0.endPoint
 * @param {*} param0.data
 * @param {failureCallback=} param0.failure
 * @param {!(Object | Function)} param0.action The action to call -> if it's a function, it will be called with the data as a parameter
 * @param {successCallback=} param0.success
 * @param {Boolean=} param0.overrideFunc If true, the action will be called even if it's a function
 * @param {Boolean=} param0.noToast If true, the toast will not be shown
 * @returns {(dispatch: Function, getState: Function) => void} The thunk to dispatch
 */
export const apiPostRequest = ({ endPoint, data, failure=()=>{}, action, success=()=>{}, overrideFunc, noToast }) => (dispatch, getState) => {
    apis.postApiCall(endPoint, data, basicEndpoints.includes(endPoint) ? constants.basicRequest : getState().auth.token,
        (res)=>{
            console.log('good');
            // console.log(res)
            console.log(res.data)
            // If it's a function call it first.
            // If it isn't, make sure it actually exists
            console.log('a');
            console.log(action);
            if (action) {
                console.log('b');
                const isFunc = ((typeof action) === 'function')
                console.log(isFunc)
                const updatedAction = isFunc && !overrideFunc ? action(res.data) : action
                console.log(updatedAction);

                updatedAction && dispatch(updatedAction)
            }

            (res?.data?.data?.token) && dispatch(setToken(res.data.data.token))
            success(res.data)
        }, (/** @type {string} */ e) => {
            noToast || Toast.show(e, {
                duration: Toast.durations.LONG,
            });
            failure(e)
        }
    )
}
