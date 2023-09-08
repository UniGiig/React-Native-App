// @ts-check
import { Platform } from "react-native";

const aws_s3_options = {
    keyPrefix: "profilePics/",
    bucket: "unigiig",
    region: "us-west-1",
    accessKey: process.env.EXPO_PUBLIC_AWS_ACCESS_KEY,
    secretKey: process.env.EXPO_PUBLIC_AWS_SECRET_KEY,
    successActionStatus: 201,
}

export default {
    isIOS: Platform.OS === "ios",
    basicUsername: 'admin',
    basicPassword: 'Admin@123',
    basicRequest: 'basic',
    reducers: {
        otpData: 'otpData',
        auth: 'auth'
    },
    googleAPIKey: "AIzaSyDwCe8TUHIRFBFqUmF0xIPCoTSsRIK4cr0",
    aws_s3_options,
    // @ts-expect-error
    defaultProfilePic: require('../../assets/bxs_user.png')
};
