import { useSelector } from 'react-redux';



const useSelect = () => {
  const Data = useSelector(state => state.clientData.items);
  
  return Data

};

export default useSelect;
