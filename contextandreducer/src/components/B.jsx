import React from 'react'
import C from './C'

function B({data}) {
  return (
    <div>
        <h1> B: Value is {data}</h1>
        <C data={data}/>
    </div>
  )
}

export default B