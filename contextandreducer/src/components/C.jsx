import React from 'react'
import D from './D'

function C({data}) {
  return (
    <div>
        <h1>C: Value is {data}</h1>
        <D data={data}/>
    </div>
  )
}

export default C