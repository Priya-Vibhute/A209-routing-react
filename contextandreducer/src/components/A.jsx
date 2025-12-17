import React from 'react'
import B from './B'

function A({data}) {
  return (
    <div>
         <h1>Value is {data}</h1>
         <B data={data}/>
    </div>
  )
}

export default A