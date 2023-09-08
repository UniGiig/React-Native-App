import { logout } from "../reducers/authReducer"
import { clearSlice as clearClientSlice } from "../reducers/clientDataReducer"
import { clearSlice as clearPostSlice } from "../reducers/postScreenReducer"
import { clearSlice as clearOtpSlice } from "../reducers/otpDataReducer"

/**
 * Clear all the slices and logout
 * 
 * @param {*} dispatch 
 */
export const logoutAction = (dispatch) => {
    dispatch(logout())
    dispatch(clearClientSlice())
    dispatch(clearPostSlice())
    dispatch(clearOtpSlice())
}