// @ts-check
import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    showPickerStart:false,
    showPickerEnd:false
}

export const rescheduleReducer = createSlice({
    name: "post",
    initialState,
    reducers: {
        setShowStartPicker: (state, action) => {
            alert(action.payload)
            state.showPickerStart = action.payload
        },
        setShowEndPicker: (state, action) => {
            state.showPickerEnd = action.payload.title
           
        },
        clearSlice: () => initialState
    }
})

export const { setShowStartPicker, setShowEndPicker, clearSlice } = rescheduleReducer.actions;

export default rescheduleReducer.reducer;