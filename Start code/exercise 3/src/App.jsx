import React from "react";

import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  {
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  {
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    product: "Table",
    price: 1070,
    quantity: 3,
  },
];

export default function App() {
  const [orders, setOrders] = React.useState(ORDERS);

  const increment = (product) => {
    setOrders(pre => 
      pre.map(order => order.product === product ? {...order, quantity: order.quantity + 1} : order)
    )
  };
  const decrement = (product) => {
    setOrders(pre => 
      pre.map(order => order.product === product && order.quantity > 0 ? {...order, quantity: order.quantity - 1} : order)
    )
  };

  const total = orders.reduce(
    (sum, order) => sum + order.price * order.quantity, 0
  );

  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map(order => (
          <OrderCard key ={order.product} 
            product={order.product}
            price={order.price}
            quantity={order.quantity}
            onIncrement={() => increment(order.product)}
            onDecrement={() => decrement(order.product)}
          />
        ))}
      </div>

      <CheckoutButton total={total}></CheckoutButton>
    </>
  );
}
