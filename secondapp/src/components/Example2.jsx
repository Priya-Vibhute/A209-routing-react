import React, { useState } from 'react'

function Example2() {
  const [name,setName]=useState("hiten")
  return (
    <div>
        <input type="text" onChange={(e)=>setName(e.target.value)}/>
        <h1>{name}</h1>
    </div>
  )
}

export default Example2