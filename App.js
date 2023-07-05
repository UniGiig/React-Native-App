

import React, { useEffect, useRef, useState } from "react";
import { Provider } from "react-redux";

import configureStore from "./src/redux/configue";


const store = configureStore();

import Routes from "./src/navigator/Routes";
import { StateContextProvider } from "./StateContext";

function App() {
  

  return (
    <Provider store={store}>

        <StateContextProvider>
            <Routes />
        </StateContextProvider>
   
    </Provider>
  );
}

export default App;
