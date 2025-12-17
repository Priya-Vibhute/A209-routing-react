import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Student from './components/Student'
import Counter from './components/Counter'
import Example2 from './components/Example2'
import Product from './components/Product'
import ShortCircuit from './components/ShortCircuit'

function App() {
  return (
    <>
       <Counter/>
       <hr />
       <Example2/>
       <hr />
       <Product/>
       <hr />
       <ShortCircuit/>
    </>
  )
}

export default App
