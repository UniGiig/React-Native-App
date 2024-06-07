import Axios from "axios";

const $http = Axios.create({
     baseURL: "https://005c-2603-8000-baf0-bbf0-a1e5-bd92-7269-fecd.ngrok-free.app/api/v1",
    // baseURL: process.env.EXPO_PUBLIC_CHANNEL_NAME == "public" ? 
        // "http://api.unigiig.com:4300/api/v1" : 
    //     "http://44.201.196.223:4300/api/v1",
    timeout: 30000,
    headers: {
        "Content-type": "Application/json",
        Accept: "Application/json",
    },
});

export default {
    axiosInstance: $http,
};
