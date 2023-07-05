import { combineReducers } from "redux";


const RootReducers = combineReducers({
  
});

export default (state, action) =>
  RootReducers(action.type === LOGOUT.LOGOUT ? undefined : state, action);
