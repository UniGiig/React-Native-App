import Axios from "axios";

const $http = Axios.create({
    // baseURL: "http://3.87.5.245:4300/api/v1",
    baseURL : "https://1293-64-136-145-110.ngrok-free.app/api/v1",
    // baseURL: (process.env.EXPO_PUBLIC_CHANNEL_NAME == "public") ? 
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
