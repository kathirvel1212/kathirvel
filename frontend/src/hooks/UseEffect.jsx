import React, { useEffect } from 'react'

const Useeffect = () => {
const [count,setCount] =useState(0);
const [value,setvalue] =useState(0);
 
 
useEffect(()=>{
    console.log("mounted")
},[count])

return (
    <>
    <div>UseEffect</div>
    <h1>{count}</h1>
    <button onClick={()=>setCount(count+1)}Increment></button>
    <button onClick={()=>setvalue(count+1)}Increment></button>
    </>
  )
}

export default Useeffect
