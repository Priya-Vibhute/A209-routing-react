import React, { useContext, useEffect } from 'react'
import { context } from './P';

function T() {

  const data=useContext(context);

  useEffect(()=>{
    console.log("T component",data);
  },[])

  return (
    <div>
      <h1>T component</h1>
      <p>{data.id}  {data.name}</p>
    </div>
  )
}

export default T