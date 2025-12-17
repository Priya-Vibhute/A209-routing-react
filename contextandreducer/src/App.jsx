import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import A from './components/A'
import P from './components/P'
import Parent from './components/Parent'

function App() {
 

  return (
    <>
       {/* <A data={89}/> */}
       {/* <P data={{id:1,name:"Nisha"}}/> */}
       <Parent/>     
    </>
  )
}

export default App
