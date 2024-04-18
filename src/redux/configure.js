// @ts-check
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducers/authReducer";
import otpDataReducer from "./reducers/otpDataReducer";
import logger from "redux-logger";
import postScreenReducer from "./reducers/postScreenReducer";
import studentDataReducer from "./reducers/studentDataReducer";
import notificationSlice from "./reducers/notificationReducer";
import clientDataReducer from "./reducers/clientDataReducer";
import rescheduleReducer from "./reducers/reschedule";

export default configureStore({
    reducer: {
        auth: authReducer,
        otpData: otpDataReducer,
        postScreen: postScreenReducer,
        clientData: clientDataReducer,
        studentData: studentDataReducer,
        notificationSlice: notificationSlice,
        rescheduleReducer: rescheduleReducer,
    },
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});
