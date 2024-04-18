// @ts-check
import { configureStore } from "@reduxjs/toolkit";
import { persistStore } from "redux-persist";
import rootReducer from "./reducers";

function configure() {
    const store = configureStore({
        reducer: rootReducer,
        //middleware: current => [...current()],
      
        // to prevent serializable issue need to add  serializableCheck: false property 
        middleware: getDefaultMiddleware =>
          getDefaultMiddleware({
              serializableCheck: false,
          }),
    });
    persistStore(store);
    return store;
}

export default configure();
