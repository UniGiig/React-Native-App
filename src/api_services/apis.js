import constants from "../constants/constants";
import { setToken } from "../redux/reducers/authReducer";
import { basicEndpoints } from "./endpoints";
import networkBuilder from "./network_builder";
import { Buffer } from 'buffer'
import crashlytics from '@react-native-firebase/crashlytics'
import Toast from "react-native-root-toast";
// import { errorhandlers } from "../constants///errorhandling";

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
    console.log("POST network request")
    console.log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
    console.log(JSON.stringify(params))
    crashlytics().log("POST network request")
    crashlytics().log(networkBuilder.axiosInstance.defaults.baseURL + endPoint)
    crashlytics().log(JSON.stringify(params))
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
 * @param {function} [errorCallBack]
 */
const getApiCall = (
    endPoint,
    paramsData,
    token,
    successCallback,
    errorCallBack = () => {}
) => {
        console.log(
            networkBuilder.axiosInstance.defaults.baseURL +
                endPoint +
                paramsData
        );
        crashlytics().log("GET network request")
        crashlytics().log(networkBuilder.axiosInstance.defaults.baseURL + endPoint)
        crashlytics().log(paramsData)
        crashlytics().log(token)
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
                //errorhandlers(error);
                // errorCallBack(error);
                errorHandler(error, errorCallBack);
            });
};

const getApiCallPromise = (...args) => {
    return new Promise((resolve, reject) => {
        getApiCall(...args, e => {
            resolve(e)
        }, e => {
            reject(e)
        })
    })
}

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
    errorCallBack = () => {}
) => {
    console.log(networkBuilder.axiosInstance.defaults.baseURL + endPoint);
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
            //errorhandlers(error);
            // errorCallBack(error);
            errorHandler(error, errorCallBack);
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
    getApiCallPromise,
    putApiCall,
    patchApiCall,
    deleteApiCall,
    headApiCall,
}
// This huge API will be used later.
const apiPostRequest = ({ endPoint, data, failure=()=>{}, action, success: finish=({})=>{} }) => (dispatch, getState) => {
    postApiCall(endPoint, data, basicEndpoints.includes(endPoint) ? constants.basicRequest : getState().auth.token,
        (res)=>{
                console.log('good');
                // console.log(res)
                console.log(res.data)
                // If it's a function call it first.
                // If it isn't, make sure it actually exists

                // This code will through if the action is originally undefined. 
                // In that case, the user is supposed to call the boring fucntion
                const isFunc = ((typeof action) === 'function')
                const updatedAction = isFunc ? action(res.data) : action

                updatedAction && dispatch(updatedAction)

                (res?.data?.data?.token) && dispatch(setToken(res.data.data.token))
                finish(res.data)
        }, failure
    )
}
// This is not ready to go
export const boringApiPostRequest = ({ 
    endPoint, 
    data, 
    failure=e=>{}, 
    success=({})=>{},
    token
}) => {
    postApiCall(endPoint, data, basicEndpoints.includes(endPoint) ? constants.basicRequest : token,
        (res)=>{
                console.log('good');
                // console.log(res)
                console.log(res.data)
                success(res.data)
        }, failure
    )
}
// This is already being used.
export const errorHandler = (error, cb) => {
    newError = 'An error occured: '
    crashlytics().log("error handler")
    crashlytics().log(error)
    crashlytics().log(error.toJSON())
    crashlytics().log(JSON.stringify(error.config))
    crashlytics().log(JSON.stringify(error.toJSON()))
    if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
            console.log("Read this");
            crashlytics().log(JSON.stringify(error.response))
            console.log(error.response.data);
            console.log(error.response.status);
            console.log(error.response.headers);
            newError += error.response.data.message ? error.response.data.message : error.response.data
    } else if (error.request) {
            // The request was made but no response was received
            // `error.request` is an instance of http.ClientRequest in node.js
            console.log("Serverside error");
            console.log(error.request);
            crashlytics().log("Serverside error")
            crashlytics().log(JSON.stringify(error.request))
            newError += "Our servers may be down. Try again in a couple minutes."
    } else {
            console.log("Our problem");
            // Something happened in setting up the request that triggered an Error
            console.log('Error', error.message);
            newError += error.message
    }
    crashlytics().recordError(error)
    Toast.show(newError, {
        duration: Toast.durations.LONG,
    });
    cb(newError)
}
