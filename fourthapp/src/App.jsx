import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Quotes from './components/Quotes'
import Recipes from './components/Recipes'
import Products from './components/Products'

function App() {
 

  return (
    <>
    <div class="accordion" id="accordionExample">

      <Quotes/>
      <Recipes/>
      <Products/>

    </div>

     
    </>
  )
}

export default App
