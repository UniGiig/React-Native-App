import apis from "../api_services/apis";
import { endpoints } from "../api_services/endpoints";
import constants from "../constants/constants";
import { updateStatus } from "../redux/reducers/authReducer";

export function validateUserSetup(nav, navigation, authData, dispatch) {
    if (authData.status !== "active") {
        apis.getApiCall(endpoints.userSetup, "", authData.token, data => {
            // I just love data!
            if (data.data.data === true) {
                dispatch(updateStatus("active"))
                return navigation.navigate(nav.route, nav.data);
            } else {
                dispatch(updateStatus("inactive"))
                navigation.navigate("Set Up 1", nav)
            }
        }, ()=>{})
    } else {
        navigation.navigate(nav.route, nav.data)
    }
}

export const chat = (gigId, userId, gigTitle, userName) => ({
    route: "Inbox Stack",
    data: {
        screen: "Chat",
        params: {
            gigId,
            userId,
            title: gigTitle,
            name: userName
        },
        initial: false,
    }
})

/**
 * 
 * @param {string} gigId // Used in redux and for student apply button
 * @param {string} studentId // Nessacary - only alternative is splitting threadId
 * @param {string} clientId // Nessacary - only alternative is splitting threadId
 * @param {Object} data 
 * @param {string} data.description // Is this used?
 * @param {string} data.title // Needed for inbox screen and can possible used in chat
 * @param {Object} data.studentData
 * @param {string} data.studentData.profilePicture // Unsure
 * @param {string} data.studentData.name // Unsure
 * @param {Object} data.clientData
 * @param {string=} data.clientData.profilePicture // Unsure
 * @param {string=} data.clientData.name // Unsure
 */
export const createChatThreadIfNessacary = async (gigId, studentId, clientId, {
    description,
    title,
    studentData: {
        profilePicture: studentProfilePicture = constants.defaultProfilePic,
        name: studentName
    },
    clientData: {
        profilePicture: clientProfilePicture = constants.defaultProfilePic,
        name: clientName
    }
}) => {
    const dataNode = {
        gigId,
        lastMessage: "",
        userId: studentId,
        client_id: clientId,
        des: description,
        title: title,
        name: clientName,
        [studentId]: {
            profilePicture:
                studentProfilePicture,
            name: user_id_info.profileInfo.firstName,
        },
        [clientId]: {
            profilePicture: clientProfilePicture,
            name: data.client.firstName + " " + data.client.lastName,
        },
        theadId: `${clientId}_${studentId}`,
    };

    try {
        const chatSessionDocRef = await firestore().doc(
            `chatSession/${baseChatId}`
        );

        console.log(JSON.stringify(dataNode));

        await chatSessionDocRef.set(dataNode);
    } catch (error) {
        console.error("Firestore Error:", error);
    }
}

export const apply = gigId => ({
    route: "Apply",
    data: gigId
})