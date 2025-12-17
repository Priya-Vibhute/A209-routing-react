import React, { useEffect, useState } from 'react'

function EffectExample1() {

 const [count,setCount]=useState(0)

 useEffect(()=>{

     const timer = setTimeout(()=>{
          console.log("Count is", count);
    },5000)

    // Cleanup Function
    return ()=>{
        clearTimeout(timer)
    }
    

 },[count])

  return (

    <div>
        <h3 onClick={()=>setCount(count+1)}>{count}</h3>
    </div>


  )
}

export default EffectExample1