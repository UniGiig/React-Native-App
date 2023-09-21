// @ts-check
import { logout } from "../reducers/authReducer"
import { clearSlice as clearClientSlice } from "../reducers/clientDataReducer"
import { clearSlice as clearPostSlice } from "../reducers/postScreenReducer"
import { clearSlice as clearOtpSlice } from "../reducers/otpDataReducer"
import { clearSlice as clearStudentSlice } from "../reducers/studentDataReducer"

/**
 * Clear all the slices and logout
 * 
 * @param {import("redux").Dispatch} dispatch 
 */
export const logoutAction = (dispatch) => {
    dispatch(logout())
    dispatch(clearClientSlice())
    dispatch(clearPostSlice())
    dispatch(clearOtpSlice())
    dispatch(clearStudentSlice())
}