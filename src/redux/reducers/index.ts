import AsyncStorage from "@react-native-async-storage/async-storage";
import { persistCombineReducers } from "redux-persist";
import authReducer from "./authReducer";
import otpDataReducer from "./otpDataReducer";
import postScreenReducer from "./postScreenReducer";
import clientDataReducer from "./clientDataReducer";
import studentDataReducer from "./studentDataReducer";
import notificationSlice from "./notificationReducer";
import rescheduleReducer from "./reschedule";

const config = {
    key: 'primary',
    storage: AsyncStorage,
  };

const state = {
    auth: authReducer,
    otpData: otpDataReducer,
    postScreen: postScreenReducer,
    clientData: clientDataReducer,
    studentData: studentDataReducer,
    notificationSlice: notificationSlice,
    rescheduleReducer: rescheduleReducer,
}

export default persistCombineReducers(config, state);