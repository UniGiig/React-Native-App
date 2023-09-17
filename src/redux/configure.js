import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducers/authReducer";
import otpDataReducer from "./reducers/otpDataReducer";
import logger from 'redux-logger';
import postScreenReducer from "./reducers/postScreenReducer";
import clientHomeReducer from "./reducers/clientHomeReducer";
import clientDataReducer from "./reducers/clientDataReducer";
import notificationSlice from "./reducers/notiificationReducer";
export default configureStore({
    reducer: {
        auth: authReducer,
        otpData: otpDataReducer,
        postScreen: postScreenReducer,
        clientHomeReducer: clientHomeReducer,
        clientData: clientDataReducer,
        notificationSlice:notificationSlice
        
    },
    middleware: current => [...current(), logger]
})