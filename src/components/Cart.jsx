import { useState } from "react";
import { pizzaCart } from "../data/pizzas";

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const increase = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0)
    );
  };

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.count,
    0
  );

  return (
    <div className="container mt-4">
      <h2>Carrito de Compras</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          className="d-flex align-items-center border p-3 mb-2 rounded"
        >
          <img
            src={item.img}
            alt={item.name}
            style={{ width: "80px", marginRight: "20px" }}
          />

          <div className="flex-grow-1">
            <h5>{item.name}</h5>
            <p>Precio: ${item.price}</p>
          </div>

          <div>
            <button
              className="btn btn-danger mx-2"
              onClick={() => decrease(item.id)}
            >
              -
            </button>

            <span>{item.count}</span>

            <button
              className="btn btn-success mx-2"
              onClick={() => increase(item.id)}
            >
              +
            </button>
          </div>
        </div>
      ))}

      <h3 className="mt-3">Total: ${total}</h3>

      <button className="btn btn-primary mt-3">Pagar</button>
    </div>
  );
};

export default Cart;


