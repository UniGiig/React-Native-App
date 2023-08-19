
import { GIG_LIST } from '../actionType';




const initialState = {
 
  list: [],
};


export default clientHomeReducer= (state = initialState, action) => {
  switch (action.type) {
    case GIG_LIST:


      return Object.assign({}, state, { list: action.list });
    
    default:
      return state;
  }
};


