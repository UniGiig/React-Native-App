import Axios from "axios";
import Constants from 'expo-constants';

const $http = Axios.create({
  baseURL: "http://localhost:3200",
  timeout: 30000,
  headers: {
    'Content-type': 'Application/json',
    Accept: 'Application/json',
 
  },
});

export default {
  axiosInstance: $http,
};