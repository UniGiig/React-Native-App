// @ts-check
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLoading: false,
    data: [],
    notificationUnreadCount: 0
};

export const notificationSlice = createSlice({
    name: "notification",
    initialState,
    reducers: {
        loader: (state, action) => {
            state.isLoading = action.payload;
        },
        setData: (state, action) => {
            state.data = action.payload;
        },
        setUnreadCount: (state, action) => {
            state.notificationUnreadCount = action.payload;
        },
    },
});

export const { loader, setData, setUnreadCount } = notificationSlice.actions;

export default notificationSlice.reducer;
