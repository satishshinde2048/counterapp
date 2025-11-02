import { useSelector, useDispatch } from 'react-redux';
import { increment } from "../state/actions/counteraction";
import { decrement } from "../state/actions/counteraction";


const Counterredux=()=>{
    const count=useSelector(state=>state.count);
    const dispatch = useDispatch();
     
    return(
        <div>
            <h1 data-testid="count">counter:{count}</h1>
            <button data-testid="Incrementbutton" type="button" onClick={()=>dispatch(increment())}>Increament</button>
             <button data-testid="Decrementbutton" type="button" onClick={()=>dispatch(decrement())}>Decreament</button>
        </div>
    )
}

export {Counterredux};