import { useSelector } from "react-redux";
import { useMemo } from "react";

const useSelect = () => {

    const requestsGigs = useSelector(state => state.clientData.requestsGigs);
    const scheduleGigs = useSelector(state => state.clientData.scheduledGigs);
    const pastGigs = useSelector(state => state.clientData.pastGigs);

    // Memoize the selector result
    const memoizedData = useMemo(() => [...requestsGigs, ...scheduleGigs, ...pastGigs], [requestsGigs,scheduleGigs,pastGigs]);

    return memoizedData;
};

export default useSelect;
