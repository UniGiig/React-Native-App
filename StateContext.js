import { createContext, useContext, useState } from "react";

/**
 * Global state context
 * Used to store data
 * - JWT
 * - stage: Lifecycle stage [Signup, Main]
 */
export const StateContext = createContext();
export const SetStateContext = createContext();

export default function useGlobalState() {
    return useContext(StateContext);
}

export function StateContextProvider({ children }) {
    const [state, setState] = useState();
    return (
        <StateContext.Provider value={[state, setState]}>
            {children}
        </StateContext.Provider>
    );
}
