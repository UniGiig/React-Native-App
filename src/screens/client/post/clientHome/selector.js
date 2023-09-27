import { useSelector } from "react-redux";

const useSelect = () => {
    const Data = useSelector(state => [...state.clientData.requestsGigs, ...state.clientData.scheduledGigs, ...state.clientData.pastGigs]);

    return Data;
};

export default useSelect;
