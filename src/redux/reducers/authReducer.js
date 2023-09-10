// @ts-check
import { createSlice } from "@reduxjs/toolkit";
import jwt_decode from "jwt-decode";
import { endpoints } from "../../api_services/endpoints";
import apis from "../../api_services/apis";

const initialState = {
    token: "",
    tokenData: {},
    isLogin: false,
    isClient: null,
    status: "inactive",
    hasGigs: false,
    /**
     * @typedef {Object} ProfileInfo
     * @property {string} firstName
     * @property {string} lastName
     * @property {string} email
     * @property {string} phoneNumber
     * @property {string} profilePicture
     * @property {string} about
     * @property {string} createdAt
     * @property {string} updatedAt
     * @property {string} _id
     */
    profileInfo: {},
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setToken: (state, action) => {
            state.token = action.payload
            state.tokenData = jwt_decode(action.payload)
        },
        login: (state, action) => {
            // alert(action.payload.isClient)
            state.isLogin = true
            console.log(action)
            state.isClient = action.payload.isClient
            state.status = action.payload.status ? "active" : "inactive"
        },
        updateStatus: (state, action) => {
            state.status = action.payload
        },
        foundGig: (state, action) => {
            state.hasGigs = true
        },
        updateProfileData: (state, action) => {
            state.profileInfo = action.payload
        },
        logout: () => initialState
    }
})

export const { setToken, login, logout, foundGig, updateStatus, updateProfileData } = authSlice.actions

export default authSlice.reducer

export const updateProfileInfoIfNessacary = (dispatch, getState) => {
    const { auth } = getState()
    if (!auth.profileInfo._id) {
        dispatch(updateProfileInfo)
    }
}

export const updateProfileInfo = (dispatch, getState) => {
    const { auth } = getState()
    const token = auth.token
    apis.postApiCall(endpoints.shared.profileInfo, {}, token, async (res) => {
        console.log(res.data);
        dispatch(updateProfileData(res.data))
    }, (err) => {
        console.log(err);
    })
}