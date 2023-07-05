import Axios from "axios";
import Constants from 'expo-constants';

const $http = Axios.create({
  baseURL: "https://localhost:3000",
  timeout: 30000,
  headers: {
    'Content-type': 'Application/json',
    Accept: 'Application/json',
 
  },
});

export default {
  axiosInstance: $http,
};