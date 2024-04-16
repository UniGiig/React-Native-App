import apis from "../api_services/apis";
import { endpoints } from "../api_services/endpoints";
import constants from "../constants/constants";
import { appLoader, updateProfileData } from "../redux/reducers/authReducer";
import firestore from "@react-native-firebase/firestore";
import messaging from "@react-native-firebase/messaging";

export function validateUserSetup(nav, navigation, authData, dispatch, chatFunc = () => {}) {
    // if (authData.status !== "active") {
    // dispatch(updateProfileInfo)
    // Removed wrapper redux code for hopefully less false negatives in setup profiel screen.
    dispatch(appLoader(true))
    apis.postApiCall(
        endpoints.shared.profileInfo,
        {},
        authData.token,
        res => {
            const updateAuthData = res.data
            dispatch(updateProfileData(res.data));
            dispatch(appLoader(false))
            if (
                !(
                    updateAuthData.firstName &&
                    updateAuthData.lastName &&
                    updateAuthData.mobileNo &&
                    updateAuthData.isMobileVerified
                )
            ) {
                if (
                    updateAuthData.isMobileVerified &&
                    updateAuthData.mobileNo
                ) {
                    navigation.navigate("Set Up 2", nav);
                } else {
                    navigation.navigate("Set Up 1", nav);
                }
            } else {
                navigation.navigate(nav.route, nav.data);
                chatFunc();
            }
        },
        () => dispatch(appLoader(false))
    );
}

export const chat = (gigId, gig, userId, gigTitle, userName, useGlobal = true, pushNotificationKey) => ({
    route: useGlobal ? "Inbox Stack" : "Chat Screen",
    data: useGlobal
        ? {
              screen: "Chat",
              params: {
                  gigId,
                  gig,
                  userId,
                  title: gigTitle,
                  name: userName,
                  fcmToken: pushNotificationKey
              },
              initial: false,
          }
        : {
              gigId,
              gig,
              userId,
              title: gigTitle,
              name: userName,
              fcmToken: pushNotificationKey
          },
});

/**
 * Creates a new chat thread if it is needed
 *
 * @param {string} gigId // Used in redux and for student apply button
 * @param {string} studentId // Nessacary - only alternative is splitting threadId
 * @param {string} clientId // Nessacary - only alternative is splitting threadId
 * @param {Object} data
 * @param {string} data.title Needed for inbox screen and can possible used in chat
 * @param {Object} data.studentData
 * @param {string} data.studentData.profilePicture Unsure
 * @param {string} data.studentData.name // Unsure
 * @param {string} data.studentData.pushNotificationKey // Unsure
 * @param {Object} data.clientData
 * @param {string=} data.clientData.profilePicture // Unsure
 * @param {string=} data.clientData.name // Unsure
 * @param {string} data.clientData.pushNotificationKey // Unsure
 */
export const createChatThreadIfNessacary = async (
    gigId,
    gig,
    studentId,
    clientId,
    {
        title,
        studentData: {
            profilePicture: studentProfilePicture = constants.defaultProfilePic,
            name: studentName,
            pushNotificationKey: studentFcmToken,
        },
        clientData: {
            profilePicture: clientProfilePicture = constants.defaultProfilePic,
            name: clientName,
            pushNotificationKey: clientFcmToken,
        },
    },
    { isClient, useGlobal }
) => {
    const dataNode = {
        gigId,
        gig,
        lastMessage: "",
        userId: studentId,
        client_id: clientId,
        title,
        [studentId]: {
            profilePicture: studentProfilePicture,
            name: studentName,
            ...(studentFcmToken && { pushNotificationKey: studentFcmToken }),
        },
        [clientId]: {
            profilePicture: clientProfilePicture,
            name: clientName,
            ...(clientFcmToken && { pushNotificationKey: clientFcmToken }),
        },
        theadId: `${clientId}_${gigId}_${studentId}`,
    };
    
    try {
        const chatSessionDocRef = firestore().doc(
            `chatSession/${dataNode.theadId}`
        );

        await chatSessionDocRef.set(dataNode, gig.data, {
            merge: true,
            // I couldn't find a more effiecent way
            // I could also disable merging, but these paramters could change
            // mergeFields: ['title', studentId, clientId],
        });
        return chat(
            gigId,
            gig,
            isClient ? studentId : clientId,
            title,
            isClient ? studentName : clientName,
            useGlobal,
            isClient ? studentFcmToken : clientFcmToken
        );
    } catch (error) {
        console.error("Firestore Error:", error);
    }
};

export const createChatThreadIfNessacaryThunk =
    (gigId, gig, gigTitle, opposingId, opposingData, useGlobal = false) =>
    async (_, getState) => {
        const { auth } = getState();
        let pushNotificationKey = null;
        await messaging()
            .getToken()
            .then(fcmToken => {
                pushNotificationKey = fcmToken;
            });
        const { isClient, tokenData } = auth;
        const { _id: userId } = tokenData;

        let clientId, studentId, clientData, studentData;
        if (isClient) {
            clientId = userId;
            studentId = opposingId;
            clientData = {
                profilePicture: auth.profileInfo.profilePicture,
                name:
                    auth.profileInfo.firstName +
                    " " +
                    auth.profileInfo.lastName,
                pushNotificationKey: pushNotificationKey,
            };
            studentData = opposingData;
        } else {
            studentId = userId;
            clientId = opposingId;
            studentData = {
                profilePicture: auth.profileInfo.profilePicture,
                name:
                    auth.profileInfo.firstName +
                    " " +
                    auth.profileInfo.lastName,
                pushNotificationKey: pushNotificationKey,
            };
            clientData = opposingData;
            // throw "not implemented";
        }

        return createChatThreadIfNessacary(
            gigId,
            gig,
            studentId,
            clientId,
            {
                title: gigTitle,
                clientData,
                studentData,
            },
            { isClient, useGlobal }
        );
    };

export const apply = gig => ({
    route: "Apply",
    data: gig,
});

export const capitalizeFirstLetter = (string) => {
    return string?.charAt(0)?.toUpperCase() + string?.slice(1);
}
