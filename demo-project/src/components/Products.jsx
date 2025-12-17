import React, { useEffect, useState } from 'react'

function Products() {

    const [products,setProducts]=useState(null);

    const fetchProducts=async ()=>{
        try
        {

         const response= await fetch("https://fakestoreapi.com/products");
         const data=await response.json();
         setProducts(data)

        }
        catch(err)
        {
          console.log(err.message)
        }


    }


    useEffect(()=>{
        fetchProducts();
    },[])

  
  return (
    <div>
        {
            products && products.map((p)=><>
            <img src={p.image}/>
                  <h1>{p.id}  {p.title}</h1>
                  <p>{p.description}</p>
                  <p>{p.price}</p>
            </>)
        }
    </div>
  )
}

export default Products