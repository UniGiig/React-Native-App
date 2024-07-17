import constants from "../constants/constants";
import { basicEndpoints, endpoints, antiToastEndpoints } from "./endpoints";
import networkBuilder from "./network_builder";
import { Buffer } from "buffer";
import crashlytics from "@react-native-firebase/crashlytics";
import Toast from "react-native-root-toast";
import { AxiosError } from "axios";

/**
 * for HEAD API request
 * @param endPoint
 * @param successCallback
 * @param errorCallBAck
 */
const headApiCall = (endPoint, successCallback, errorCallBack) => {
    networkBuilder.axiosInstance
        .head(endPoint)
        .then(response => {
            successCallback(response);
        })
        .catch(error => {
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
    successCallback: (msg: any) => void = () => {},
    errorCallBack: (e: string) => void = () => {}
) => {
    crashlytics().log("POST network request");
    crashlytics().log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
    crashlytics().log(JSON.stringify(params));
    networkBuilder.axiosInstance
        .post(endPoint, params, {
            headers: {
                Authorization:
                    token !== constants.basicRequest
                        ? `Bearer ${token}`
                        : "Basic " +
                          Buffer.from(
                              constants.basicUsername +
                                  ":" +
                                  constants.basicPassword
                          ).toString("base64"),
            },
        })
        .then(response => {
            successCallback(response);
        })
        .catch(error => {
            errorHandler(error, errorCallBack, endPoint);
                    });
};

/**
 * for GET API request
 * @param endPoint
 * @param paramsData
 * @param successCallback
 * @param {function} [errorCallBack]
 */
const getApiCall = (
    endPoint: string,
    paramsData: string,
    token: string,
    successCallback: (msg: any) => void = () => {},
    errorCallBack: (e: string) => void = () => {}
) => {
    crashlytics().log("GET network request");
    crashlytics().log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
    crashlytics().log(paramsData);
    crashlytics().log(token);

    console.log("Endpoint",networkBuilder.axiosInstance.defaults.baseURL + endPoint)
    console.log("Params",paramsData)
    console.log(token)
    networkBuilder.axiosInstance
        .get(endPoint + paramsData, {
            headers: {
                Authorization:
                    token !== constants.basicRequest
                        ? `Bearer ${token}`
                        : "Basic " +
                          Buffer.from(
                              constants.basicUsername +
                                  ":" +
                                  constants.basicPassword
                          ).toString("base64"),
            },
        })
        .then(response => {
            successCallback(response);
        })
        .catch(error => {
            errorHandler(error, errorCallBack, endPoint);
        });
};

const getApiCallPromise = (...args: [string, any, string]) => {
    return new Promise((resolve, reject) => {
        getApiCall(
            ...args,
            e => {
                resolve(e);
            },
            e => {
                reject(e);
            }
        );
    });
};

/**
 * for PUT API request
 * @param endPoint
 * @param paramsData
 * @param token
 * @callback successCallback
 * @callback errorCallBack
 */
const putApiCall = (
    endPoint,
    paramsData,
    token,
    successCallback,
    errorCallBack: (error?: string) => void = () => {}
) => {
    networkBuilder.axiosInstance
        .put(endPoint, paramsData, {
            headers: {
                Authorization:
                    token !== constants.basicRequest
                        ? `Bearer ${token}`
                        : "Basic " +
                          Buffer.from(
                              constants.basicUsername +
                                  ":" +
                                  constants.basicPassword
                          ).toString("base64"),
            },
        })
        .then(response => {
            successCallback(response);
        })
        .catch(error => {
            errorHandler(error, errorCallBack, endPoint);
        });
};

/**
 * for DELETE API request
 * @param endPoint
 * @param paramsData
 * @param successCallback
 * @param errorCallBack
 */
const deleteApiCall = (endPoint, successCallback, errorCallBack) => {
    networkBuilder.axiosInstance
        .delete(endPoint, {})
        .then(response => {
            successCallback(response);
        })
        .catch(error => {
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
const patchApiCall = (endPoint, params, successCallback, errorCallBack) => {
    networkBuilder.axiosInstance
        .patch(endPoint, params)
        .then(response => {
            successCallback(response);
        })
        .catch(error => {
            errorCallBack(error);
        });
};

export default {
    postApiCall,
    getApiCall,
    getApiCallPromise,
    putApiCall,
    patchApiCall,
    deleteApiCall,
    headApiCall,
};
// This is not ready to go
export const boringApiPostRequest = ({
    endPoint,
    data,
    failure = e => {},
    success = ({}) => {},
    token,
}) => {
    postApiCall(
        endPoint,
        data,
        basicEndpoints.includes(endPoint) ? constants.basicRequest : token,
        res => {
            success(res.data);
        },
        failure
    );
};
// This is already being used.
export const errorHandler = (error: AxiosError, cb: {(error: string): void; }, endPoint: string) => {
    let newError = "Sorry: ";
    crashlytics().log("error handler");
    // @ts-expect-error
    crashlytics().log(error);
    // @ts-expect-error
    crashlytics().log(error.toJSON());
    crashlytics().log(JSON.stringify(error.config));
    crashlytics().log(JSON.stringify(error.toJSON()));
    if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        crashlytics().log(JSON.stringify(error.response));
        newError += (error.response.data as any).message
            ? (error.response.data as any).message
            : error.response.data;
    } else if (error.request) {
        // The request was made but no response was received
        // `error.request` is an instance of http.ClientRequest in node.js
        crashlytics().log("Serverside error");
        crashlytics().log(JSON.stringify(error.request));
        newError += "Our servers may be down. Try again in a couple minutes.";
    } else {
        // Something happened in setting up the request that triggered an Error
        newError += error.message;
    }
    crashlytics().recordError(error);
    if (!antiToastEndpoints.includes(endPoint)) {
        Toast.show(newError, {
            duration: 5000,
        });
    } 
    cb(newError);
};
