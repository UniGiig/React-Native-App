import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducers/authReducer";
import otpDataReducer from "./reducers/otpDataReducer";
import logger from 'redux-logger';
import postScreenReducer from "./reducers/postScreenReducer";
import clientHomeReducer from "./reducers/clientHomeReducer";

export default configureStore({
    reducer: {
        auth: authReducer,
        otpData: otpDataReducer,
        postScreen: postScreenReducer,
        clientHomeReducer:clientHomeReducer
    },
    middleware: current => [...current(), logger]
})