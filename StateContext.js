import { createContext, useState } from "react";

/** 
 * Global state context
 * Used to store data
 * - user: Current firebase user
 * - stage: Lifecycle stage [Signup, Main]
 * - db_user: Unneccsary and should not be used, but we need it.
*/
export const StateContext =  createContext();
export const SetStateContext =  createContext();

export function StateContextProvider({ children }) {
    const [state, setState] = useState({
        user: null,
        stage: 0,
    })
    return (
    <StateContext.Provider value={state}>
        <SetStateContext.Provider value={setState}>
            {children}
        </SetStateContext.Provider>
    </StateContext.Provider>)
}