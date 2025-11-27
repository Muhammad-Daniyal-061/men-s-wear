// src/store/useCartStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

  
const useCartStore = create(persist((set, get) => ({
  cart: [],

  // ✅ Add item to cart
addToCart: (item, size, rating, navigate) => {
  // Normalize item and add size & rating
  const normalizedItem = {
    ...item,
    id: item.id || item._id,
    size,
    rating,
    qty: 1,
  };

  const cart = get().cart;

  // Check if same item with same size exists
  const existing = cart.find(
    (i) => i.id === normalizedItem.id && i.size === size
  );

  if (existing) {
    // Increment quantity for same item + size
    set({
      cart: cart.map((i) =>
        i.id === normalizedItem.id && i.size === size
          ? { ...i, qty: i.qty + 1 }
          : i
      ),
    });
  } else {
    // Add new item
    set({ cart: [...cart, normalizedItem] });
  }

  // Optionally navigate to cart page
  // if (navigate) navigate("/cart");
},

  // ✅ Increase quantity
  increaseQty: (id) => {
    set({
      cart: get().cart.map((i) =>
        i.id === id ? { ...i, qty: i.qty + 1 } : i
      ),
    });
  },

  // ✅ Decrease quantity
  decreaseQty: (id) => {
    set({
      cart: get().cart
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0), // removes item when qty = 0
    });
  },

  // ✅ Get quantity of a specific item
  getQty: (id) => {


    
    const item = get().cart.find((i) => i.id === id);
    return item ? item.qty : 0;
  },


  removeFromCart: (id) => {
        set({
          cart: get().cart.filter((i) => i.id !== id),
        });
      },

  totalAmount:()=>{
    return get().cart.reduce((sum,item)=> ( sum + item.price * item.qty ),0)
  },


totalItem: () => {
  const cart = get().cart || [];
  return cart.reduce((total, item) => total + (item.qty || 0), 0);},


 totalOFeachItem: (id) => {
  const item = get().cart.find((i) => i.id === id);
  if (!item) return 0; 
  return item.qty * item.price;
},

        clearCart: () => {
        set({ cart: [] });
      },
}
)

  
),{
      name: "cart-storage", // key name in localStorage
    });

export default useCartStore;
