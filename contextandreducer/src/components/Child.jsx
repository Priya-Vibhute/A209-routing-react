import React, { useEffect } from 'react'

function Child({value}) {
  useEffect(()=>{
    console.log("Child component",value)
  })
  return (
    <div>Child</div>
  )
}

export default React.memo(Child)