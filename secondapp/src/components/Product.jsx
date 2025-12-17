import React, { useState } from 'react'

function Product() {

 const [products,setProducts]= useState(["Laptop","Mobile","Tablet","p1","p2"]);
 
 const AllCategories=[
    {id:"C1",name:"Electronics"},
    {id:"C2",name:"Groceries"},
    {id:"C3",name:"Clothes"}
 ]

 const [categories,setCategories]=useState(AllCategories);



  return (
    <div>

        { products.map((i,index)=> <p key={index}> {i} </p>) }

        <hr />

        {categories.map((c,i)=><div key={i}>
           <p>Id is {c.id}</p>
           <p>Name is {c.name}</p>
           <hr />
        </div>)}

        



        
    </div>
  )
}

export default Product