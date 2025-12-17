import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Product from './components/Product'
import Recipes from './components/Recipes'
import EffectExample1 from './components/EffectExample1'


const allRecipes = [
  {
    id: 1,
    name: "Classic Margherita Pizza",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Fresh mozzarella cheese",
      "Fresh basil leaves",
      "Olive oil",
      "Salt and pepper to taste",
    ],
  },
  {
    id: 2,
    name: "Vegetarian Stir-Fry",
    ingredients: [
      "Tofu, cubed",
      "Broccoli florets",
      "Carrots, sliced",
      "Bell peppers, sliced",
      "Soy sauce",
      "Ginger, minced",
      "Garlic, minced",
      "Sesame oil",
      "Cooked rice for serving",
    ],
  },

  {
    id: 3,
    name: "Chocolate Chip Cookies",
    ingredients: [
      "All-purpose flour",
      "Butter, softened",
      "Brown sugar",
      "White sugar",
      "Eggs",
      "Vanilla extract",
      "Baking soda",
      "Salt",
      "Chocolate chips",
    ],
  },
];

function App() {
  return (
    <>
      <Product id={101} name={"Laptop"} price={45000} />
      <Product id={102} name={"Mobile"} price={35000} />
      <Product id={103} name={"Tshirt"} price={500}/>
      

      {allRecipes.map((r,i)=><Recipes 
                              key={i}
                              id={r.id} 
                              name={r.name} 
                              ingredients={r.ingredients}/>)}
                              
      <EffectExample1/>
     </>
  );
}

export default App
