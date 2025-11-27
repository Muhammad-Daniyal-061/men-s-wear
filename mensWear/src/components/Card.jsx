import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa6";
import useCartStore from "../store/useCartStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";






export default function Card({ image, title, price, product,  id }) {

  const [productId, setProductId] = useState("")
  const navigate = useNavigate();
  const { addToCart, increaseQty, decreaseQty, getQty } = useCartStore();
  const qty = getQty(id); 

  const handleProductId = (e) => {
    setProductId(id)
    if(productId !== "") {
      console.log(productId);
      
    }
    // console.log(id)
  }

  return (
  
<div
  className="h-60 w-50 bg-white p-2 rounded shadow-2xl m-4
  flex flex-col hover:scale-105 select-none transition-all duration-200"
>
  {/* Image Click → Navigate */}
  <Link to={`/products/${id}`} className="block h-[70%]">
    <img
      className="h-full w-full rounded object-cover"
      src={image}
      alt={title}
    />
  </Link>

  <h2 className="capitalize font-medium mt-1">{title}</h2>
  <p className="text-sm">Price: {price}</p>

  {qty === 0 ? (
    <button
      className="bg-blue-950 text-white p-1 rounded hover:bg-black text-xs mt-1"
      onClick={() => addToCart(product, navigate)}
    >
      Add to cart
    </button>
  ) : (
    <div className="flex items-center gap-1 mt-1">
      <p className="text-xs font-semibold">Qty:</p>

      <FaMinus
        className="p-0.5 bg-amber-100 hover:bg-black hover:text-white cursor-pointer"
        onClick={() => decreaseQty(id)}
      />

      <p className="text-xs font-semibold">{qty}</p>

      <FaPlus
        className={`p-0.5 bg-amber-100 hover:bg-black hover:text-white cursor-pointer ${
          qty === 20
            ? "opacity-50 cursor-not-allowed hover:bg-amber-100 hover:text-black"
            : ""
        }`}
        onClick={() => increaseQty(id)}
      />
    </div>
  )}
</div>
 
  );
}


// import { FaPlus } from "react-icons/fa";
// import { FaMinus } from "react-icons/fa6";
// import useCartStore from "../store/useCartStore";

// export default function Card({ image, title, price, product, id }) {
//   const { addToCart, increaseQty, decreaseQty, getQty } = useCartStore();
//   const qty = getQty(id);

//   return (
//     <div className="h-60 w-50 bg-white p-2 rounded shadow-2xl m-4 flex flex-col hover:scale-105 cursor-pointer select-none">
//       <img className="h-[70%] w-full rounded" src={image} alt={title} />
//       <h2 className="capitalize font-medium">{title}</h2>
//       <p>Price {price}</p>

//       {qty === 0 ? (
//         <button
//           className="bg-blue-950 text-white p-1 rounded hover:bg-black text-xs select-none"
//           onClick={() => addToCart(product)}
//         >
//           Add to Cart
//         </button>
//       ) : (
//         <div className="flex items-center gap-1">
//           <p className="text-xs font-semibold select-none">Qty:</p>
//           <FaMinus
//             className="p-0.5 bg-amber-100 hover:bg-black hover:text-white select-none"
//             onClick={() => decreaseQty(id)}
//           />
//           <p className="text-xs select-none font-semibold p-0.5">{qty}</p>
//           <FaPlus
//             className={`p-0.5 bg-amber-100 hover:bg-black hover:text-white select-none ${
//               qty === 20
//                 ? "opacity-50 cursor-not-allowed hover:bg-amber-100 hover:text-black"
//                 : ""
//             }`}
//             onClick={() => qty < 20 && increaseQty(id)}
//           />
//         </div>
//       )}
//     </div>
//   );
// }




 