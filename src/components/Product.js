import React, { useEffect, useState } from "react";

export default function Product(props) {

  const  [quantity, setQuantity] = useState(0)
  const [total, setTotal] = useState(0)
      const increment = () => {
        setQuantity(quantity + 1)
      }
      const decrement = () => {
        if(quantity > 0) setQuantity(quantity-1)
      } 

      useEffect(()=> {
        setTotal(quantity * props.product.price)
      },[quantity, props.product.price])
  return (

    <div className="row">
      <div className="col-6">
        <h2>
          {props.product.name}
          <span className="badge bg-secondary">
            ₹{props.product.price}
          </span>
        </h2>
      </div>
      <div className="col-4">
        <div
          class="btn-group"
          role="group"
          aria-label="Basic mixed styles example"
        >
          <button onClick={decrement} type="button" class="btn btn-danger">
            -
          </button>
          <button  type="button" class="btn btn-warning">
            {quantity}
          </button>
          <button onClick={increment} type="button" class="btn btn-success">
            +
          </button>
        </div>
      </div>
      <div className="col-4">
        <h6>Total = ₹{total}</h6>
      </div>
    </div>
  );
}

