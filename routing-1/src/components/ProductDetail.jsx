import React, { useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'

function ProductDetail() {

 const {id}= useParams()
 const [searchParams,setSearchParams]=useSearchParams();

 useEffect(()=>{

  console.log(searchParams)
  console.log(searchParams.get('category'));
  console.log(searchParams.get("sort"));

 },[])


  return (
    <div>
      <h4>Product Detail Component {id}</h4>
      <button onClick={()=>setSearchParams({brand:"XYZ",price:"50000"})}>Add</button>
    </div>
  )
}

export default ProductDetail