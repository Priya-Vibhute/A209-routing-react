import React from 'react'

function Product({id,name,price}) {
  return (
    <div>
      <div className="col-sm-6">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title">{id} {name}</h5>
            <p className="card-text">
             Price of product is {price}
            </p>
            <a href="#" className="btn btn-primary">
              Go somewhere
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product