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
    isLoading: false,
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
    unreadCount: 0,
    messageList: [],
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        appLoader: (state, action) => {
            state.isLoading = action.payload;
        },
        setToken: (state, action) => {
            state.token = action.payload;
            state.tokenData = jwt_decode(action.payload);
        },
        login: (state, action) => {
            // alert(action.payload.isClient)
            state.isLogin = true;
            state.isClient = action.payload.isClient;
            state.status = action.payload.status ? "active" : "inactive";
        },
        updateStatus: (state, action) => {
            state.status = action.payload;
        },
        foundGig: (state, action) => {
            state.hasGigs = true;
        },
        updateProfileData: (state, action) => {
            state.profileInfo = action.payload;
        },
        logout: () => initialState,

        setUnreadCount: (state, action) => {
            state.unreadCount = action.payload;
        },
        setMessageList: (state, action) => {
            state.messageList = action.payload;
        },
    },
});

export const {
    setToken,
    login,
    logout,
    foundGig,
    updateStatus,
    updateProfileData,
    appLoader,
    setUnreadCount,
    setMessageList,
} = authSlice.actions;

export default authSlice.reducer;

export const updateProfileInfoIfNessacary = (dispatch, getState) => {
    const { auth } = getState();
    if (!auth.profileInfo._id) {
        dispatch(updateProfileInfo);
    }
};

export const updateProfileInfo = (dispatch, getState) => {
    const { auth } = getState();
    dispatch(appLoader(true));
    const token = auth.token;
    apis.postApiCall(
        endpoints.shared.profileInfo,
        {},
        token,
        async res => {
            dispatch(appLoader(false));
            dispatch(updateProfileData(res.data));
        },
        err => {
            dispatch(appLoader(false));
            console.log(err);
        }
    );
};
