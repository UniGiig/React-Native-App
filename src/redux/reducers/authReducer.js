import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: "",
  isLogin: false,
  isClient: null
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setToken: (state, action) => {
            state.token = action.payload
        },
        login: (state, action) => {
            state.isLogin = true
            console.log(action)
            state.isClient = action.payload.isClient
        },
        logout: () => initialState
    }
})

export const { setToken, login, logout } = authSlice.actions

export default authSlice.reducer