import { createContext, useState } from "react";

export const StateContext =  createContext();
export const SetStateContext =  createContext();

export function StateContextProvider({ children }) {
    const [state, setState] = useState({
        user: null
    })
    return (
    <StateContext.Provider value={state}>
        <SetStateContext.Provider value={setState}>
            {children}
        </SetStateContext.Provider>
    </StateContext.Provider>)
}