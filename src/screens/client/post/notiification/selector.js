import { useSelector } from "react-redux";

const useSelect = () => {
    const notificationList = useSelector(state => state.notificationSlice.data);
    const loader = useSelector(state => state.notificationSlice.isLoading);

    return { notificationList, loader };
};

export default useSelect;
