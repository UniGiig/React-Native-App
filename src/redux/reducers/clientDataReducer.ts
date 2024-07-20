// /@ts-check
import { createSlice } from "@reduxjs/toolkit";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { foundGig } from "./authReducer";

/**
 * @typedef {Object} Applicant
 */

/**
 * @typedef {Object} Gig
 * @property {string} _id
 * @property {string} title
 * @property {string} description
 * @property {string} category
 * @property {string} address
 * @property {string} price
 * @property {boolean} isPriceNegotiable
 * @property {boolean} isShowMobileNo
 * @property {boolean} isShowLocation
 * @property {string} dateTime
 * @property {string} endDateTime
 * @property {boolean} isDateTimeFlexible
 * @property {number} appliedUsers
 * @property {number} viewedUsers
 * @property {string} status
 * @property {string} createdAt
 * @property {string} updatedAt
 */

/**
 * @type {Object} initialState
 * @typedef {Object} initialState
 * @property {Object.<Gig["_id"], Gig[]>} items
 * @property {Object.<Gig["_id"], Applicant[]>} applicants
 * @property {string} gigsRefreshDate Last time the gigs list was refreshed
 * @property {string} applicantsRefreshDate Last time the applicants list was refreshed
 */
const initialState = {
    items: {},
    gigsRefreshDate: JSON.stringify(new Date()),
    applicants: {},
    applicantsRefreshDate: JSON.stringify(new Date()),
    scheduledGigs: [],
    requestsGigs: [],
    pastGigs: [],
    homeActiveGigs: [],
    homeScheduledGigs: [],
};

export const clientDataSlice = createSlice({
    name: "clientData",
    initialState,
    reducers: {
        addScheduledGigs: (state, action) => {
            state.scheduledGigs.concat(action.payload);
        },
        replaceScheduledGigs: (state, action) => {
            state.scheduledGigs = action.payload;
        },
        addRequestGigs: (state, action) => {
            state.requestsGigs.concat(action.payload);
        },
        replaceRequestGigs: (state, action) => {
            state.requestsGigs = action.payload;
        },
        addPastGigs: (state, action) => {
            state.pastGigs.concat(action.payload);
        },
        replacePastGigs: (state, action) => {
            state.pastGigs = action.payload;
        },
        replaceHomeGigs: (state, action) => {
            state.homeActiveGigs = action.payload.activeGigs?.data;
            state.homeScheduledGigs = action.payload.scheduledGigs?.data;
        },
        /**
         *
         * @param {initialState} state
         * @param {Object} action
         */
        addApplicants: (state, action) => {
            const { gigId, applicants } = action.payload;
            state.applicantsRefreshDate = JSON.stringify(new Date());
            // state.applicants[gigId] = [
            //     ...(state.applicants[gigId] || []),
            //     ...applicants,
            // ];
            state.applicants[gigId] = applicants;
        },
        clearSlice: () => initialState,
    },
});

export const {
    addApplicants,
    clearSlice,
    addScheduledGigs,
    replaceScheduledGigs,
    addRequestGigs,
    replaceRequestGigs,
    addPastGigs,
    replacePastGigs,
    replaceHomeGigs,
} = clientDataSlice.actions;

export default clientDataSlice.reducer;

const updateGigsNew =
    (
        /** @type {String} */ endpoint,
        /** @type {(arg0: Array) => any} */ thunk
    ) =>
    (dispatch, getState) => {
        const token = getState().auth.token;
        apis.getApiCall(endpoint, "", token, data => {
            if (data.data.data.data.length > 0) {
                // @ts-expect-error
                dispatch(foundGig());
            }
            dispatch(thunk(data.data.data.data));
        });
    };

const updateNewHomeGigs =
    (
        /** @type {String} */ endpoint,
        /** @type {(arg0: Array) => any} */ thunk
    ) =>
    (dispatch, getState) => {
        const token = getState().auth.token;
        apis.getApiCall(endpoint, "", token, data => {
            if (
                data.data.data.activeGigs?.data?.length ||
                data.data.data.scheduledGigs?.data?.length
            ) {
                // @ts-expect-error
                dispatch(foundGig());
            }
            dispatch(thunk(data.data.data));
        });
    };

export const updateApplicantsForGigIfNecessary =
    gigId => (dispatch, getState) => {
        const { clientData } = getState();
        // @ts-expect-error
        if (
            !clientData.applicants[gigId] ||
            new Date() - new Date(clientData.applicantsRefreshDate) >
                1000 * 60 * 60 * 24
        ) {
            dispatch(updateApplicantsForGig(gigId));
        } else {
            dispatch(updateApplicantsForGig(gigId));
        }
    };

export const updateApplicantsForGig = gigId => (dispatch, getState) => {
    const token = getState().auth.token;
    apis.getApiCall(endpoints.client.applicants, gigId, token, data => {
        dispatch(
            addApplicants({
                gigId,
                applicants: data.data.map(item => {
                    return {
                        ...item.userId,
                        whyHireMe: item?.whyHireMe,
                        status: item?.status,
                        linkedInURL: item?.userId?.linkedInURL
                    };
                }),
            })
        );
    });
};

export const updateScheduledGigsIfNecessary = (dispatch, getState) => {
    const { clientData } = getState();
    if (
        clientData.scheduledGigs.length <= 0 ||
        new Date() - new Date(clientData.gigsRefreshDate) > 1000 * 60 * 60 * 24
    ) {
        dispatch(updateScheduledGigs);
    }
};

export const updateScheduledGigs = updateGigsNew(
    endpoints.client.clientSchedule,
    replaceScheduledGigs
);

export const updateRequestGigsIfNecessary = (dispatch, getState) => {
    const { clientData } = getState();
    if (
        clientData.requestsGigs.length <= 0 ||
        new Date() - new Date(clientData.gigsRefreshDate) > 1000 * 60 * 60 * 24
    ) {
        dispatch(updateRequestGigs);
    }
};

export const updateRequestGigs = updateGigsNew(
    endpoints.client.clientRequest,
    replaceRequestGigs
);

export const updatePastGigsIfNecessary = (dispatch, getState) => {
    const { clientData } = getState();
    if (
        clientData.pastGigs.length <= 0 ||
        new Date() - new Date(clientData.gigsRefreshDate) > 1000 * 60 * 60 * 24
    ) {
        dispatch(updatePastGigs);
    }
};

export const updatePastGigs = updateGigsNew(
    endpoints.client.clientPast,
    replacePastGigs
);

export const updateHomeGigs = updateNewHomeGigs(
    endpoints.client.clientGigs,
    replaceHomeGigs
);
