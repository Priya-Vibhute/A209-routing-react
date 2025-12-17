import React from 'react'

function Recipes({id,name,ingredients}) {

  return (
    <div>
      <div
        class="card text-white bg-primary mb-3"
        style={{ maxWidth: 18 + "rem" }}
      >
        <div class="card-header">Recipe Details</div>
        <div class="card-body">
          <h5 class="card-title">
            {id} {name}
          </h5>
       
            <ul class="card-text">
              {ingredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
         
        </div>
      </div>
    </div>
  );
}

export default Recipes