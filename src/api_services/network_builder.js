import Axios from "axios";
import * as Updates from "expo-updates"

const $http = Axios.create({
    //  baseURL: "http://44.201.196.223:4300/api/v1",
    baseURL: (
        process.env.EXPO_PUBLIC_CHANNEL_NAME == "public" ||
        Updates.channel == "production" ||
        false // Used for forcing to prod before builds
    ) ? 
        "http://api.unigiig.com:4300/api/v1" : 
        "http://44.201.196.223:4300/api/v1",
    timeout: 30000,
    headers: {
        "Content-type": "Application/json",
        Accept: "Application/json",
    },
});

export default {
    axiosInstance: $http,
};
