import React from "react";

export default function OrderCard({product, price, quantity, onIncrement, onDecrement}) {
  const format = (price) => "$ " + price;

  return (
    <div className="order">
      <div>
        <h4>{product}</h4>
        <small>{format(price)}</small>
      </div>

      <div className="order-quantity">
        <div className="order-button" onClick={quantity === 0 ? null : onDecrement}>-</div>
        <h4>{quantity}</h4>
        <div className="order-button" onClick={onIncrement}>+</div>
      </div>
    </div>
  );
}
