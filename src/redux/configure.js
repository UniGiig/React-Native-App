// @ts-check
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducers/authReducer";
import otpDataReducer from "./reducers/otpDataReducer";
import logger from 'redux-logger';
import postScreenReducer from "./reducers/postScreenReducer";
import studentDataReducer from "./reducers/studentDataReducer";
import notificationSlice from "./reducers/notificationReducer";
import clientDataReducer from "./reducers/clientDataReducer";
export default configureStore({
    reducer: {
        auth: authReducer,
        otpData: otpDataReducer,
        postScreen: postScreenReducer,
        clientData: clientDataReducer,
        studentData: studentDataReducer,
        notificationSlice: notificationSlice        
    },
    middleware: current => [...current(), logger]
})