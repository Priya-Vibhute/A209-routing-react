import React, { useEffect, useState } from 'react'
import Child from './Child';

function Parent() {
 
   useEffect(()=>{
    console.log("Parent Compoent",count)
   })

   const [count,setCount]=useState(0);
   const [data,setData]=useState(0);

   const increment=()=>{
     setCount(count+1);
     if(count%10==0)
     {
        setData(count)
     }
   }

  return (
    <div>
       <h1 onClick={()=>increment()}>{count}</h1>
       <Child value={data}/>
    </div>
  )
}

export default Parent