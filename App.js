import { GestureHandlerRootView } from 'react-native-gesture-handler';

import React from "react";
import { Provider } from "react-redux";
import store from "./src/redux/configure";

import Routes from "./src/navigator/Routes";
import { StateContextProvider } from "./StateContext";
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

function App() {
    return (
        <React.StrictMode>
            <GestureHandlerRootView style={{flex: 1}}>
                {/* <BottomSheetModalProvider> */}
                    <Provider store={store}>
                        <StateContextProvider>
                            <Routes />
                        </StateContextProvider>
                    </Provider>
                {/* </BottomSheetModalProvider> */}
            </GestureHandlerRootView>
        </React.StrictMode>
    );
}

export default App;
