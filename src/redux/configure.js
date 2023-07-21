import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducers/authReducer";
import otpDataReducer from "./reducers/otpDataReducer";
import logger from 'redux-logger';
import postScreenReducer from "./reducers/postScreenReducer";

export default configureStore({
    reducer: {
        auth: authReducer,
        otpData: otpDataReducer,
        postScreen: postScreenReducer
    },
    middleware: current => [...current(), logger]
})