// @ts-check
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    list: [],
};

export const clientHomeReducer = (state = initialState, action) => {
    switch (action.type) {
        case gigList:

            return Object.assign({}, state, { list: action.list });
        default:
            return state;
    }
};


// 

export const clientHomeSlice = createSlice({
    initialState,
    name: "clientHome",
    reducers: {
        gigList: (state, action) => {
            state.list = action.payload
        },
        clearSlice: () => initialState
    }
})

export const { gigList } = clientHomeSlice.actions

// Make this default soon
export default clientHomeSlice.reducer

// USAGE:
// const dispatch = useDispatch()
// dispatch(listGigs([1, 2, 3, 4, 5]))
// const list = useSelector(state => state.clientHome.list)