import React from "react";
import useCartStore from "../store/useCartStore";
import { Link} from "react-router-dom"
function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart } = useCartStore();

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-3">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between mb-3 border-b pb-2">
              <div>
                <h2 className="font-medium">{item.title || item.name}</h2>
                <p>Qty: {item.qty}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <button onClick={() => increaseQty(item.id)}>+</button>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
         <div className="flex justify-around">
           <button
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded cursor-pointer shadow-lg hover:scale-102"
            onClick={clearCart}
          >
            Clear Cart
          </button>
          <Link to="/checkout" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded cursor-pointer shadow-lg hover:scale-102">Proceed to Checkout</Link>
         </div>
        </>
      )}
    </div>
  );
}

export default Cart;
