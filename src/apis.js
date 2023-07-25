import { basicEndpoints } from "./endpoints";
import networkBuilder from "./network_builder";
import { Buffer } from 'buffer'
// import { errorhandlers } from "../constants///errorhandling";

export const constants = {
    basicRequest: "basic",
    basicPassword: "Admin@123",
    basicUsername: "admin",
}

/**
 * for HEAD API request
 * @param endPoint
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
 * @param successCallback
 * @param errorCallBAck
 */
const postApiCall = (
        endPoint,
        params,
        token,
        successCallback,
        errorCallBack
) => {
    console.log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
    networkBuilder.axiosInstance
        .post(endPoint, params, {
                headers: {
                        'Authorization': token !== constants.basicRequest ? `Bearer ${token}` : 'Basic ' + Buffer.from(constants.basicUsername + ':' + constants.basicPassword).toString('base64')
                }
        })
        .then((response) => {
            successCallback(response);
        })
        .catch((error) => {
                // errorhandlers(error);
                
                // errorCallBack(error);
                errorHandler(error, errorCallBack)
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
        token,
        successCallback,
        errorCallBack
) => {
        console.log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
        networkBuilder.axiosInstance
                .get(endPoint + paramsData, {
                    headers: {
                        Authorization: "Bearer: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NGEwMDc5MWNiOGI2NWE2Y2IyYThkYWUiLCJhY2NvdW50TGV2ZWwiOjEsImlhdCI6MTY5MDI2MTM5NiwiZXhwIjoxNzA1ODEzMzk2fQ.SkAoyEW75qSkwH1pUYFXXZMQdYDOqMHRnsrSVJz1tHI"
                    }
                })
                .then((response) => {
                        successCallback(response);
                })
                .catch((error) => {
                        //errorhandlers(error);'
                        let newError = ''
                        if (error.response) {
                            // The request was made and the server responded with a status code
                            // that falls out of the range of 2xx
                            console.log("Read this");
                            console.log(error.response.data);
                            console.log(error.response.status);
                            console.log(error.response.headers);
                            newError += error.response.data.message ? error.response.data.message : error.response.data
                    } else if (error.request) {
                            // The request was made but no response was received
                            // `error.request` is an instance of http.ClientRequest in node.js
                            console.log("Serverside error");
                            console.log(error.request);
                            newError += "Our servers may be down. Try again in a couple minutes."
                    } else {
                            console.log("Our problem");
                            // Something happened in setting up the request that triggered an Error
                            console.log('Error', error.message);
                            newError += error.message
                    }
                    console.log(newError)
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
// This is already being used.
export const errorHandler = (error, cb) => {
    newError = 'An error occured: '
    if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
            console.log("Read this");
            console.log(error.response.data);
            console.log(error.response.status);
            console.log(error.response.headers);
            newError += error.response.data.message ? error.response.data.message : error.response.data
    } else if (error.request) {
            // The request was made but no response was received
            // `error.request` is an instance of http.ClientRequest in node.js
            console.log("Serverside error");
            console.log(error.request);
            newError += "Our servers may be down. Try again in a couple minutes."
    } else {
            console.log("Our problem");
            // Something happened in setting up the request that triggered an Error
            console.log('Error', error.message);
            newError += error.message
    }
    cb(newError)
}
