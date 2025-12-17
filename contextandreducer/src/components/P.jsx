import React, { createContext } from 'react'
import R from './R'

export const context=createContext()

function P({data}) {
  return (
    <div>
      <h1>P component</h1>
      <context.Provider value={data}>
           <R />
      </context.Provider>
    </div>
  );
}


export default P