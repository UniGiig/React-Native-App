// @ts-check
import { createSlice } from "@reduxjs/toolkit";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { foundGig } from "./authReducer";

/**
 * @type {Object} initialState
 * @typedef {Object} initialState
 * @property {Object.<string, import("./clientDataReducer").Gig>} items
 * @property {import("./clientDataReducer").Gig[]} scheduledGigs
 * @property {import("./clientDataReducer").Gig[]} pendingGigs
 * @property {import("./clientDataReducer").Gig[]} pastGigs
 * @property {string} gigsRefreshDate Last time the gigs list was refreshed
 */
const initialState = {
    items: {},
    scheduledGigs: [],
    pendingGigs: [],
    pastGigs: [],
    otherGigs: [],
    gigsRefreshDate: JSON.stringify(new Date()),
    studentActiveGigs: [],
    studentScheduledGigs: [],
};

export const studentDataSlice = createSlice({
    name: "studentData",
    initialState,
    reducers: {
        addScheduledGigs: (state, action) => {
            state.scheduledGigs.concat(action.payload);
        },
        replaceScheduledGigs: (state, action) => {
            state.scheduledGigs = action.payload;
        },
        addPendingGigs: (state, action) => {
            state.pendingGigs.concat(action.payload);
        },
        replacePendingGigs: (state, action) => {
            state.pendingGigs = action.payload;
        },
        addPastGigs: (state, action) => {
            state.pastGigs.concat(action.payload);
        },
        replacePastGigs: (state, action) => {
            state.pastGigs = action.payload;
        },
        // addOtherGigs: (state, action) => {
        //     state.otherGigs.concat(action.payload);
        // },
        replaceOtherGigs: (state, action) => {
            state.studentActiveGigs = action.payload.activeGigs?.data;
            state.studentScheduledGigs = action.payload.scheduledGigs?.data;
        },
        /**
         *
         * @param {*} state
         * @param {Object} action
         * @param {import("./clientDataReducer").Gig[]} action.payload
         * @param {string} action.type
         */
        addGigs: (state, action) => {
            state.gigsRefreshDate = JSON.stringify(new Date());
            action.payload.forEach(gig => {
                state.items[gig._id] = {
                    ...state.items[gig._id],
                    ...gig,
                };
            });
        },

        clearSlice: () => initialState,
    },
});

export const {
    addGigs,
    clearSlice,
    addPastGigs,
    addPendingGigs,
    addScheduledGigs,
    // addOtherGigs,
    replacePastGigs,
    replacePendingGigs,
    replaceScheduledGigs,
    replaceOtherGigs,
} = studentDataSlice.actions;

export default studentDataSlice.reducer;

export const updateGigsIfNecessary = (dispatch, getState) => {
    const { studentData } = getState();
    if (Object.keys(studentData.items).length == 0) {
        dispatch(updateGigs);
    }
};

export const updateGigs = (dispatch, getState) => {
    const token = getState().auth.token;
    apis.getApiCall(endpoints.student.redux, "", token, data => {
        dispatch(addGigs(data.data.data.data));
    });
};

const updateGigsNew =
    (
        /** @type {String} */ endpoint,
        /** @type {(arg0: Array) => any} */ thunk
    ) =>
    (dispatch, getState) => {
        const token = getState().auth.token;
        apis.getApiCall(endpoint, "", token, data => {
            if (data.data.data.data.length > 0) // @ts-ignore
                {
                // ts-expect-error
                dispatch(foundGig());
            }
            dispatch(thunk(data.data.data.data));
        });
    };

const updateHomeGigsNew =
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
                dispatch(foundGig());
            }
            dispatch(thunk(data.data.data));
        });
    };

export const updateScheduledGigsIfNecessary = (dispatch, getState) => {
    const { studentData } = getState();
    studentData.scheduledGigs.length <= 0 && dispatch(updateScheduledGigs);
};

export const updateScheduledGigs = updateGigsNew(
    endpoints.student.scheduled,
    replaceScheduledGigs
);

export const updatePendingGigsIfNecessary = (dispatch, getState) => {
    const { studentData } = getState();
    studentData.pendingGigs.length <= 0 && dispatch(updatePendingGigs);
};

export const updatePendingGigs = updateGigsNew(
    endpoints.student.pending,
    replacePendingGigs
);

export const updatePastGigsIfNecessary = (dispatch, getState) => {
    const { studentData } = getState();
    studentData.pastGigs.length <= 0 && dispatch(updatePastGigs);
};

export const updatePastGigs = updateGigsNew(
    endpoints.student.past,
    replacePastGigs
);

export const updateOtherGigsIfNecessary = (dispatch, getState) => {
    dispatch(updateOtherGigs);
};

export const updateOtherGigs = updateHomeGigsNew(
    endpoints.student.redux,
    replaceOtherGigs
);
