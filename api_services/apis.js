import networkBuilder from "./network_builder";
// import { errorhandlers } from "../constants///errorhandling";

/**
 * for POST API request
 * @param endPoint
 * @param params
 * @param successCallback
 * @param errorCallBAck
 */
const headApiCall = (
  endPoint,
  successCallback,
  errorCallBack
) => {
  networkBuilder.axiosInstance
    .head(endPoint)
    .then((response) => {
      successCallback(response);
    })
    .catch((error) => {
    //   //errorhandlers(error);
      errorCallBack(error);
    });
};

/**
 * for POST API request
 * @param endPoint
 * @param params
 * @param config
 * @param successCallback
 * @param errorCallBAck
 */
const postApiCall = (
  endPoint,
  params,
  config,
  successCallback,
  errorCallBack
) => {
  console.log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
  networkBuilder.axiosInstance
    .post(endPoint, params, config)
    .then((response) => {
      successCallback(response);
    })
    .catch((error) => {
    //   //errorhandlers(error);
      errorCallBack(error);
    });
};

/**
 * for GET API request
 * @param endPoint
 * @param paramsData
 * @param successCallback
 * @param errorCallBack
 */
const getApiCall = (
  endPoint,
  paramsData,
  successCallback,
  errorCallBack
) => {
  console.log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
  networkBuilder.axiosInstance
    .get(endPoint + paramsData)
    .then((response) => {
      successCallback(response);
    })
    .catch((error) => {
      //errorhandlers(error);
      errorCallBack(error);
    });
};

/**
 * for PUT API request
 * @param endPoint
 * @param paramsData
 * @param successCallback
 * @param errorCallBack
 */
const putApiCall = (
  endPoint,
  paramsData,
  successCallback,
  errorCallBack
) => {
  console.log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
  networkBuilder.axiosInstance
    .put(endPoint, paramsData)
    .then((response) => {
      successCallback(response);
    })
    .catch((error) => {
      //errorhandlers(error);
      errorCallBack(error);
    });
};

/**
 * for DELETE API request
 * @param endPoint
 * @param paramsData
 * @param successCallback
 * @param errorCallBack
 */
const deleteApiCall = (
  endPoint,
  successCallback,
  errorCallBack
) => {
  console.log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
  networkBuilder.axiosInstance
    .delete(endPoint, {})
    .then((response) => {
      successCallback(response);
    })
    .catch((error) => {
      //errorhandlers(error);
      errorCallBack(error);
    });
};

/**
 * for PATCH Api request
 * @param endPoint
 * @param params
 * @param successCallback
 * @param errorCallBack
 */
const patchApiCall = (
  endPoint,
  params,
  successCallback,
  errorCallBack
) => {
  console.log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
  networkBuilder.axiosInstance
    .patch(endPoint, params)
    .then((response) => {
      successCallback(response);
    })
    .catch((error) => {
      //errorhandlers(error);
      errorCallBack(error);
    });
};

export default {
  postApiCall,
  getApiCall,
  putApiCall,
  patchApiCall,
  deleteApiCall,
  headApiCall,
}