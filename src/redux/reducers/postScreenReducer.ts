// @ts-check
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    title: "",
    description: "",
    dateTimeFlexible: false,
    startDate: "",
    endDate: "",
    recurring: "",
    price: 0,
    address: "",
    priceNegotiable: false,
    showNumber: false,
    showAddress: false,
    category: "",
    isVirtual: false,
    isInPerson: false,
    recurringType: "onetime",
    duration: 0,
};

export const postScreenSlice = createSlice({
    name: "post",
    initialState,
    reducers: {
        setCategory: (state, action) => {
            state.category = action.payload;
        },
        updateGigInfo: (state, action) => {
            state.title = action.payload.title;
            state.description = action.payload.description;
            state.dateTimeFlexible = !!action.payload.dateTimeFlexible;
            state.startDate = JSON.parse(action.payload.startDate);
            state.endDate = JSON.parse(action.payload.endDate);
            state.recurringType = action.payload.recurringType;
            state.price = Number(action.payload.price);
            state.address = action.payload.address || "";
            // Boolean fixing
            state.priceNegotiable = !!action.payload.priceNegotiable;
            state.showNumber = !!action.payload.showNumber;
            state.showAddress = !!action.payload.showAddress;
            state.isVirtual = !!action.payload.isVirtual;
            state.isInPerson = !!action.payload.isInPerson;
            state.duration = action.payload.duration;
        },
        clearSlice: () => initialState,
    },
});

export const { setCategory, updateGigInfo, clearSlice } =
    postScreenSlice.actions;

export default postScreenSlice.reducer;
