import Axios from "axios";

const $http = Axios.create({
    baseURL: "https://18af-207-151-52-189.ngrok-free.app/api/v1",
    //  baseURL: "http://3.87.5.245:4300/api/v1",
    // baseURL: (process.env.EXPO_PUBLIC_CHANNEL_NAME == "public") ? 
    //     "http://api.unigiig.com:4300/api/v1" : 
    //     "http://3.87.5.245:4300/api/v1",
    // baseURL: (process.env.EXPO_PUBLIC_CHANNEL_NAME == "public" || true) ? 
    //     "http://api.unigiig.com:4300/api/v1" : 
    //     "http://3.87.5.245:4300/api/v1",
    timeout: 30000,
    headers: {
        "Content-type": "Application/json",
        Accept: "Application/json",
    },
});

export default {
    axiosInstance: $http,
};
