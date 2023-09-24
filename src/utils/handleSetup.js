import apis from "../api_services/apis";
import { endpoints } from "../api_services/endpoints";
import constants from "../constants/constants";
import { updateProfileInfo, updateStatus } from "../redux/reducers/authReducer";
import firestore from "@react-native-firebase/firestore";

export function validateUserSetup(nav, navigation, authData, dispatch) {
    // if (authData.status !== "active") {
    // dispatch(updateProfileInfo)
    updateProfileInfo(dispatch, ()=>({auth: authData}));
    console.log(authData.profileInfo);
    if (!(authData.profileInfo?.firstName && authData.profileInfo?.lastName && authData.profileInfo?.mobileNo && authData.profileInfo?.isMobileVerified)) {

        if (authData.profileInfo?.isMobileVerified && authData.profileInfo?.mobileNo) {
            navigation.navigate("Set Up 2", nav);
        } else {
            navigation.navigate("Set Up 1", nav);
        }

        // apis.getApiCall(
        //     endpoints.userSetup,
        //     "",
        //     authData.token,
        //     (data) => {
        //         // I just love data!
        //         if (data.data.data === true) {
        //             dispatch(updateStatus("active"));
        //             return navigation.navigate(nav.route, nav.data);
        //         } else {
        //             dispatch(updateStatus("inactive"));
        //             navigation.navigate("Set Up 1", nav);
        //         }
        //     },
        //     () => {}
        // );
    } else {
        navigation.navigate(nav.route, nav.data);
    }
}

export const chat = (gigId, userId, gigTitle, userName, useGlobal = true) => ({
    route: useGlobal ? "Inbox Stack" : "Chat Screen",
    data: useGlobal
        ? {
            screen: "Chat",
            params: {
                gigId,
                userId,
                title: gigTitle,
                name: userName,
            },
            initial: false,
          }
        : {
              gigId,
              userId,
              title: gigTitle,
              name: userName,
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
 * @param {Object} data.clientData
 * @param {string=} data.clientData.profilePicture // Unsure
 * @param {string=} data.clientData.name // Unsure
 */
export const createChatThreadIfNessacary = async (
    gigId,
    studentId,
    clientId,
    {
        title,
        studentData: {
            profilePicture: studentProfilePicture = constants.defaultProfilePic,
            name: studentName,
        },
        clientData: {
            profilePicture: clientProfilePicture = constants.defaultProfilePic,
            name: clientName,
        },
    },
    {
        isClient,
        useGlobal
    }
) => {
    const dataNode = {
        gigId,
        lastMessage: "",
        userId: studentId,
        client_id: clientId,
        title,
        [studentId]: {
            profilePicture: studentProfilePicture,
            name: studentName,
        },
        [clientId]: {
            profilePicture: clientProfilePicture,
            name: clientName,
        },
        theadId: `${clientId}_${gigId}_${studentId}`,
    };

    try {
        const chatSessionDocRef = firestore().doc(
            `chatSession/${dataNode.theadId}`
        );

        console.log(JSON.stringify(dataNode));

        await chatSessionDocRef.set(dataNode, {
            merge: true
            // I couldn't find a more effiecent way
            // I could also disable merging, but these paramters could change
            // mergeFields: ['title', studentId, clientId],
        });
        return chat(gigId, isClient ? studentId : clientId, title, isClient ? studentName : clientName, useGlobal)
    } catch (error) {
        console.log(dataNode);
        console.error("Firestore Error:", error);
    }
};

export const createChatThreadIfNessacaryThunk =
    (gigId, opposingId, opposingData, useGlobal = false) =>
    (_, getState) => {
        const {
            auth,
            clientData: clientGigData,
            studentData: { items: studentGigData },
        } = getState();
        const { isClient, tokenData } = auth;
        const { _id: userId } = tokenData;

        let clientId, studentId, gigTitle, clientData, studentData;
        if (isClient) {
            clientId = userId;
            studentId = opposingId;
            gigTitle = clientGigData.items?.[gigId]?.title;
            clientData = {
                profilePicture: auth.profileInfo.profilePicture,
                name: auth.profileInfo.firstName,
            };
            studentData = opposingData;
        } else {
            studentId = userId;
            clientId = opposingId;
            gigTitle = studentGigData?.[gigId]?.title;
            studentData = {
                profilePicture: auth.profileInfo.profilePicture,
                name: auth.profileInfo.firstName,
            };
            clientData = opposingData;
            // throw "not implemented";
        }

        return createChatThreadIfNessacary(
            gigId,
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

export const apply = (gigId) => ({
    route: "Apply",
    data: gigId,
});
