import { Platform } from "react-native";

export default {
    isIOS: Platform.OS === "ios",
    basicUsername: 'admin',
    basicPassword: 'Admin@123',
    basicRequest: 'basic',
    reducers: {
        otpData: 'otpData',
        auth: 'auth'
    }
};