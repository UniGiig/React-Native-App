import { combineReducers } from "redux";
import loginReducers from './reducers/loginReducer'
import actionType from "./actionType";

const RootReducers = combineReducers({
  loginReducers
});

export default (state, action) =>
  RootReducers(action.type === actionType.LOGOUT ? undefined : state, action);
