import constants from "../constants/constants";
import { basicEndpoints, antiToastEndpoints } from "./endpoints";
import networkBuilder from "./network_builder";
import { Buffer } from "buffer";
import crashlytics from "@react-native-firebase/crashlytics";
import Toast from "react-native-root-toast";
import type { AxiosError, AxiosResponse } from "axios";

/**
 * for HEAD API request
 * @param endPoint
 * @param successCallback
 * @param errorCallBack
 */
const headApiCall = (
    endPoint: string,
    successCallback: (arg0: AxiosResponse<any, any>) => void,
    errorCallBack: (arg0: any) => void
) => {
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
 * @param token
 * @param successCallback
 * @param errorCallBack
 */
const postApiCall = (
    endPoint: string,
    params: any,
    token: string,
    successCallback: {
        (res: any): void;
        (arg0: AxiosResponse<any, any>): void;
    },
    errorCallBack: (e: any) => void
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
    successCallback: (arg0: AxiosResponse<any, any>) => void,
    errorCallBack = (e: any) => {}
) => {
    crashlytics().log("GET network request");
    crashlytics().log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
    crashlytics().log(paramsData);
    crashlytics().log(token);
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

/**
 * for PUT API request
 * @param endPoint
 * @param paramsData
 * @param token
 * @callback successCallback
 * @callback errorCallBack
 */
const putApiCall = (
    endPoint: string,
    paramsData: any,
    token: string,
    successCallback: (arg0: AxiosResponse<any, any>) => void,
    errorCallBack = (e: any) => {}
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
const deleteApiCall = (
    endPoint: string,
    successCallback: (arg0: AxiosResponse<any, any>) => void,
    errorCallBack: (arg0: any) => void
) => {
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
const patchApiCall = (
    endPoint: string,
    params: any,
    successCallback: (arg0: AxiosResponse<any, any>) => void,
    errorCallBack: (arg0: any) => void
) => {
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
    putApiCall,
    patchApiCall,
    deleteApiCall,
    headApiCall,
};
// This is not ready to go
export const boringApiPostRequest = ({
    endPoint,
    data,
    failure = (e: any) => {},
    success = ({}) => {},
    token,
}) => {
    postApiCall(
        endPoint,
        data,
        basicEndpoints.includes(endPoint) ? constants.basicRequest : token,
        (res: { data: {} }) => {
            success(res.data);
        },
        failure
    );
};
// This is already being used.
export const errorHandler = (
    error: AxiosError<ServerResponse,any>,
    cb: {
        (e: any): void;
        (e: any): void;
        (e: any): void;
        (arg0: string): void;
    },
    endPoint: string
) => {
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
        newError += error.response.data.message
            ? error.response.data.message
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
