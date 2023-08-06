// @ts-check
import { createSlice } from "@reduxjs/toolkit";
import apis from "../../api_services/apis";
import constants from "../../constants/constants";
import { setToken } from "./authReducer";
import { basicEndpoints } from "../../api_services/endpoints";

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
        }
    }
})

export const { enterPhone, enterEmail } = otpDataSlice.actions

export default otpDataSlice.reducer

/**
 * 
 * @param {{
 * endPoint: String
 * data: any
 * failure: any
 * action: {
 * type: String
 * payload: any
 * } | function
 * success: any
 * }} param0 
 * @returns 
 */
export const apiPostRequest = ({ endPoint, data, failure=()=>{}, action, success=()=>{} }) => (dispatch, getState) => {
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
                const updatedAction = isFunc ? action(res.data) : action
                console.log(updatedAction);

                updatedAction && dispatch(updatedAction)
            }

            (res?.data?.data?.token) && dispatch(setToken(res.data.data.token))
            success(res.data)
        }, failure
    )
}
