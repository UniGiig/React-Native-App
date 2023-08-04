import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    title: "",
    description: "",
    dateTimeFlexible: "",
    startDate: "",
    endDate: "",
    recurring: "",
    price: 0,
    priceNegotiable: false,
    showNumber: false,
    showAddress: false,
    category: "",
    comments: ""
}

export const postScreenSlice = createSlice({
    name: "post",
    initialState,
    reducers: {
        setCategory: (state, action) => {
            state.category = action.payload
        },
        updateGigInfo: (state, action) => {
            state.title = action.payload.title
            state.description = action.payload.description
            state.dateTimeFlexible = action.payload.dateTimeFlexible ? true : false
            state.startDate = JSON.parse(action.payload.startDate)
            state.endDate = JSON.parse(action.payload.endDate)
            state.recurring = action.payload.recurring
            state.price = Number(action.payload.price)
            state.address = action.payload.address || ""
            // Boolean fixing
            state.priceNegotiable = action.payload.priceNegotiable ? true : false
            state.showNumber = action.payload.showNumber ? true : false
            state.showAddress = action.payload.showAddress ? true : false
        },
        addComment: (state, action) => {
            state.comments = action.payload
        }
    }
})

export const { setCategory, updateGigInfo, addComment } = postScreenSlice.actions;

export default postScreenSlice.reducer;