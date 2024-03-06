import { useSelector } from "react-redux";

const useSelect = () => {
    const notificationList = useSelector(state => state.notificationSlice.data);
    const loader = useSelector(state => state.notificationSlice.isLoading);
    const totalRecord = useSelector(
        state => state.notificationSlice.totalRecord
    );
    return { notificationList, loader, totalRecord };
};

export default useSelect;
