import actionType from "../actionType";


const initialState = {
  loginData: "this data is from login Reducer",
  isLogin: true,
};

const loginReducers = (state = initialState, action) => {
  switch (action.type) {
    case actionType.LOGIN:
      return Object.assign({}, state, { loginData: action.loginData });
    case actionType.LOGIN:
      return Object.assign({}, state, { isLogin: action.isLogin });
    default:
      return state;
  }
};
export default loginReducers;
