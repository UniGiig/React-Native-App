import Axios from "axios";

const $http = Axios.create({
  // baseURL: "http://35.175.139.115:4300/api/v1/",
  // baseURL: "https://cc42-45-27-27-145.ngrok.io/api/v1",
  baseURL: "https://a316-2600-1700-2d7f-c000-dc10-70f3-943f-83e4.ngrok-free.app/api/v1",
  timeout: 30000,
  headers: {
      'Content-type': 'Application/json',
      Accept: 'Application/json',
  },
});

export default {
  axiosInstance: $http,
};