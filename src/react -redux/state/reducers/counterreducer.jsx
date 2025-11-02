import { INCREMENT,DECREMENT } from "../../contants/actionTypes";

const INIT_STATE={
    count:0
}

const counterreducer=(state=INIT_STATE,action)=>{
    switch(action.type){
        case INCREMENT:
            return {...state,count:state.count+1};

        case DECREMENT:
             return {...state,count:state.count-1};  
        
      default:
        return state;

    } 
}

export {counterreducer}