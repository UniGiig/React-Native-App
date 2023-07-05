import { createStore, applyMiddleware } from "redux";
import thunk from "redux-thunk";


const initialState = {};

export default function configureStore() {
  return createStore(rootReducer, initialState, applyMiddleware(thunk));
}
