import React, { useEffect, useState } from "react";

function Recipes() {
  const [recipes, setRecipes] = useState(null);

  const fetchRecipes = () => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => setRecipes(data.recipes));
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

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
          Recipes
        </button>
      </h2>
      <div
        id="collapseOne"
        class="accordion-collapse collapse show"
        aria-labelledby="headingOne"
        data-bs-parent="#accordionExample"
      >
        <div class="accordion-body">
          <div class="row row-cols-1 row-cols-md-5 g-4">
            {recipes &&
              recipes.map((r) => (
                <div class="col">
                  <div class="card">
                    <img src={r.image} class="card-img-top" alt="..." />
                    <div class="card-body">
                      <h5 class="card-title">{r.name}</h5>
                      <p class="card-text">Ingredients: {r.ingredients}</p>
                      <p className="card-text">Preperation Time:{r.prepTimeMinutes}</p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Recipes;
