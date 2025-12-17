import React, { useEffect, useState } from 'react'

function Products() {

 const [products,setProducts]= useState(null);

 const fetchProducts=()=>{

   fetch("https://dummyjson.com/products")
   .then(res=>res.json())
   .then(data=>setProducts(data.products))
 }

 useEffect(()=>{
   fetchProducts();
 },[])


  return (
    <div class="accordion-item">
      <h2 class="accordion-header" id="headingOne">
        <button
          class="accordion-button"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#collapseOne"
          aria-expanded="true"
          aria-controls="collapseOne"
        >
          Accordion Item #1
        </button>
      </h2>
      <div
        id="collapseOne"
        class="accordion-collapse collapse show"
        aria-labelledby="headingOne"
        data-bs-parent="#accordionExample"
      >
        <div class="accordion-body">

          <div class="row row-cols-1 row-cols-md-4 g-4">

            {products &&  products.map((p)=><div class="col">
    <div class="card">
      <img src={p.thumbnail} class="card-img-top" alt="..."/>
      <div class="card-body">
        <h5 class="card-title">{p.title}</h5>
        <p class="card-text">{p.description}</p>
      </div>
    </div>
  </div>)}


          </div>


       
        </div>
      </div>
    </div>
  );
}

export default Products