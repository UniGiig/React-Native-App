import { GestureHandlerRootView } from "react-native-gesture-handler";

import React from "react";
import { Provider } from "react-redux";
import store from "./src/redux/configure";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Routes from "./src/navigator/Routes";
// import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { RootSiblingParent } from "react-native-root-siblings";
import { StateContextProvider } from "./StateContext";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";
function App() {
    const persistor = persistStore(store, {}, () => {});
    return (
        // <React.StrictMode>
        <GestureHandlerRootView style={{ flex: 1 }}>
            <StateContextProvider>
                {/* <BottomSheetModalProvider> */}
                <RootSiblingParent>
                    <Provider store={store}>
                        <PersistGate loading={null} persistor={persistor}>
                            <SafeAreaProvider>
                                <Routes />
                            </SafeAreaProvider>
                        </PersistGate>
                    </Provider>
                </RootSiblingParent>
                {/* </BottomSheetModalProvider> */}
            </StateContextProvider>
        </GestureHandlerRootView>
        // </React.StrictMode>
    );
}

export default App;
