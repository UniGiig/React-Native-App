import { useSelector } from 'react-redux';



const useSelect = () => {
  const Data = useSelector((state) => state.clientHomeReducer.list);
  
  return Data

};

export default useSelect;
