import React, { useState } from 'react'

function Counter() {
  
 const [count,setCount]=useState(0);
 const increment=()=>{
    setCount(count+1)
 }

  return (
    <div>
        <h4>Count is {count}</h4>
        <button onClick={()=>increment()}>Increment</button>
        <button onClick={()=>setCount(0)}>Reset</button>
        <button onClick={()=>setCount(count-1)}>Decrement</button>

        <hr />

       
    </div>
  )
}

export default Counter