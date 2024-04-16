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
    defaultProfilePic: require('../../assets/bxs_user.png'),
    studentEmailRegex: "[A-Za-z0-9._%+-]{1,254}@[A-Za-z0-9.-]{1,100}\.edu|abhilashachugh@gmail.com|abhilasha_chugh@yahoo.com|reena1892@gmail.com|go4harshil@gmail.com|caprianurag@yahoo.com|ajuneja@unigiig.com|Abhilashajuneja@hotmail.com",
    // One of 'dev', 'private', or 'public'
    channelName: process.env.EXPO_PUBLIC_CHANNEL_NAME
};
