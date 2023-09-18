// @ts-check
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
   
    isLoading:false,
    data:[]
    
};

export const notificationSlice  = createSlice({
    name: 'notification',
    initialState,
    reducers: {
        loader: (state, action) => {
            state.isLoading = action.payload
            
        },
        setData: (state, action) => {
            state.data = action.payload
            
        },
     
    }
})

export const { loader, setData } = notificationSlice.actions

export default notificationSlice.reducer
