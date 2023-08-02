import { createSlice } from "@reduxjs/toolkit";
import jwt_decode from "jwt-decode";

const initialState = {
  token: "",
  tokenData: {},
  isLogin: false,
  isClient: null,
  status: "inactive",
  hasGigs: false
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
        logout: () => initialState
    }
})

export const { setToken, login, logout, foundGig, updateStatus } = authSlice.actions

export default authSlice.reducer