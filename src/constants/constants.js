// @ts-check
import { Platform } from "react-native";

const aws_s3_options = {
    keyPrefix: "profilePics/",
    bucket: "unigiig",
    region: "us-west-1",
    accessKey: "AKIA2TKGHSWUYFNYCHJE",
    secretKey: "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",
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
