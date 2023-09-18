// /@ts-check
import { createSlice } from "@reduxjs/toolkit";
import apis from "../../api_services/apis";
import { endpoints } from "../../api_services/endpoints";
import { appLoader, foundGig } from "./authReducer";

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
    pastGigs:[],
    schedulegig:[],
    requestGig:[],
    pastGig:[]
}

export const clientDataSlice = createSlice({
    name: 'clientData',
    initialState,
    reducers: {
        /**
         * 
         * @param {*} state 
         * @param {Object} action 
         * @param {Gig[]} action.payload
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
        updateSchedule: (state, action) => {
           
            state.schedulegig = action.payload
        },
        updateRequestGig: (state, action) => {
           
            state.requestGig = action.payload
        },
        updatePastGig: (state, action) => {
           
            state.pastGig = action.payload
        },
        /**
         * 
         * @param {initialState} state
         * @param {Object} action
         */
        addApplicants: (state, action) => {
            const { gigId, applicants } = action.payload
            state.applicantsRefreshDate = JSON.stringify(new Date())
            state.applicants[gigId] = [...(state.applicants[gigId] || []), ...applicants]
        },
        clearSlice: () => initialState
    }
})

export const { addApplicants, addGigs, clearSlice,updateSchedule ,updatePastGig,updateRequestGig} = clientDataSlice.actions

export default clientDataSlice.reducer

export const updateGigsIfNecessary = (dispatch, getState) => {
    console.log("updateGigsIfNecessary")
    const { clientData } = getState()
    // @ts-expect-error
    if (Object.keys(clientData.items).length == 0 || new Date() - new Date(clientData.gigsRefreshDate) > 1000 * 60 * 60 * 24) {
        dispatch(updateGigs)
    }
}

export const updateGigs = (dispatch, getState) => {
    const token = getState().auth.token
    console.log("updateGigs")
    apis.getApiCall(endpoints.client.myGigs, '', token, data => {
        console.log(JSON.stringify(data.data.data.data))
        if (data.data.data.data.length > 0) {
            // @ts-expect-error
            dispatch(foundGig())
        }
        console.log(data.data.data.data)
        dispatch(addGigs(data.data.data.data))
    })
}

export const updateApplicantsIfNecessary = (dispatch, getState) => {
    console.log("updateApplicantsIfNecessary")
    const { clientData } = getState()
    // @ts-expect-error
    if (Object.keys(clientData.applicants).length == 0 || new Date() - new Date(clientData.applicantsRefreshDate) > 1000 * 60 * 60 * 24) {
        dispatch(updateApplicants)
    }
}

export const updateApplicants = (dispatch, getState) => {
    const token = getState().auth.token
    console.log("updateApplicants")
    let iteraterTxt = '?'
    for (const gigId of Object.keys(getState().clientData.items)) {
        iteraterTxt += `&gigs=${gigId}`
    }

    iteraterTxt = iteraterTxt.replace('?&', '?')

    apis.getApiCall(endpoints.client.modifiedMyGigs, iteraterTxt, token, data => {
        data.data.forEach(gig => {
            dispatch(addApplicants({
                gigId: gig.gigId._id,
                applicants: [gig.userId]
            }))
        })
    })
}

export const updateApplicantsForGigIfNecessary = (gigId) => (dispatch, getState) => {
    console.log("updateApplicantsForGigIfNecessary")
    const { clientData } = getState()
    // @ts-expect-error
    if (!clientData.applicants[gigId] || new Date() - new Date(clientData.applicantsRefreshDate) > 1000 * 60 * 60 * 24) {
        dispatch(updateApplicantsForGig(gigId))
    }
}

export const updateApplicantsForGig = (gigId) => (dispatch, getState) => {
    const token = getState().auth.token
    console.log("updateApplicantsForGig")
    apis.getApiCall(endpoints.client.applicants, gigId, token, data =>
        dispatch(addApplicants({
            gigId,
            applicants: data.data.map(item => item.userId)
        }))
    )
}


export const getScheduleData = (isLoading,isEmpty) => (dispatch, getState) => {
    const token = getState().auth.token
    isEmpty &&  dispatch(updateSchedule([]))
    dispatch(appLoader(isLoading))
    apis.getApiCall(endpoints.client.clientSchedule, "", token, (data) => {
     
        dispatch(updateSchedule([...data.data.data.data]))
        dispatch(appLoader(false))
    },(err)=>{
        dispatch(appLoader(false))
        
    }
   
       
    )
}

export const getRequestData = (isLoading,isEmpty) => (dispatch, getState) => {
    const token = getState().auth.token
   isEmpty && dispatch(updateRequestGig([]))
dispatch(appLoader(isLoading))
    apis.getApiCall(endpoints.client.clientRequest, "", token, (data) => {

        dispatch(updateRequestGig([...data.data.data.data]))
        dispatch(appLoader(false))
        
        console.log(JSON.stringify(data.data.data.data))
    },(err)=>{
        dispatch(appLoader(false))
   
    }
   
       
    )
}


export const getPastData = (isLoading,isEmpty) => (dispatch, getState) => {
    const token = getState().auth.token
dispatch(appLoader(isLoading))
isEmpty && dispatch(updatePastGig([]))
    apis.getApiCall(endpoints.client.clientPast, "", token, (data) => {

        dispatch(updatePastGig([...data.data.data.data]))
        dispatch(appLoader(false))
        console.log(JSON.stringify("Past.data.data.data"))
        console.log(JSON.stringify(data.data.data.data))
    },(err)=>{
        dispatch(appLoader(false))
        alert(err)
    }
   
       
    )
}
