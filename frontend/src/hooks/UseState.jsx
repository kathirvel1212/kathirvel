import react,{useState} from 'react'
 
const UseState =() => {
    //const {value,setvalue}=usestate(initialvalue);
    const [count,setCount]=useState(0)
    const[value,setValue] =useState("");

    const handleDecrement = ()=>{
     setCount(count-1);
    };

    return (
    <div>
        <h1>{value}</h1>
        <input type="text" onChange={(e) =>setValue(e.target.value)} placehloder="enter the value"/>
        <h1>{count}</h1>
        <button onClick={handleDecrement}>Decrement</button>
        </div>
    )
}
      
      
export default UseState;