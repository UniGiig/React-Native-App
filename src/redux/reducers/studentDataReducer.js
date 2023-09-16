// @ts-check
import { createSlice } from "@reduxjs/toolkit";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { foundGig } from "./authReducer";


/**
 * @type {Object} initialState
 * @typedef {Object} initialState
 * @property {string} gigsRefreshDate Last time the gigs list was refreshed
 * @property {Object.<string, import("./clientDataReducer").Gig[]>} items
 */
const initialState = {
    items: {},
    gigsRefreshDate: JSON.stringify(new Date()),
}

export const studentDataSlice = createSlice({
    name: 'studentData',
    initialState,
    reducers: {
        /**
         * 
         * @param {*} state 
         * @param {Object} action 
         * @param {import("./clientDataReducer").Gig[]} action.payload
         * @param {string} action.type
         */
        addGigs: (state, action) => {
            state.gigsRefreshDate = JSON.stringify(new Date())
            action.payload.forEach(gig => {
                state.items[gig._id] = {
                    ...state.items[gig._id],
                    ...gig
                }
            })
        },

        clearSlice: () => initialState
    }
})

export const { addGigs, clearSlice } = studentDataSlice.actions

export default studentDataSlice.reducer

export const updateGigsIfNecessary = (dispatch, getState) => {
    console.log("updateGigsIfNecessary")
    const { studentData } = getState()
    // @ts-expect-error
    if (Object.keys(studentData.items).length == 0 || new Date() - new Date(studentData.gigsRefreshDate) > 1000 * 60 * 60 * 24) {
        dispatch(updateGigs)
    }
}

export const updateGigs = (dispatch, getState) => {
    const token = getState().auth.token
    console.log("updateGigs")
    apis.getApiCall(endpoints.student.redux, '', token, data => {
        // console.log(JSON.stringify(data.data.data))
        dispatch(addGigs(data.data.data.data))
    })
}
