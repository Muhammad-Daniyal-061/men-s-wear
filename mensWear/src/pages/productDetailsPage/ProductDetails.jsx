import React, { use, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Rating from "react-rating";
import { FaStar, FaRegStar } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa6";
import image1 from "../../assets/pictures/polo.jpg";
import image2 from "../../assets/pictures/poloBlue.jpg";
import image3 from "../../assets/pictures/profileImage.jpg";
import useCartStore from "../../store/useCartStore.js";
import axios from "axios";

function ProductDetails() {
  const { addToCart, increaseQty, decreaseQty, getQty } = useCartStore();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [rating, setRating] = useState(null);
  const [size, setSize] = useState("");
  const [info, setInfo] = useState("description");
  // console.log(info);
const qty = getQty(id);
  useEffect(() => {
    const fetchingProduct = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/api/v1/products/${id}`
        );
        setProduct(res.data.product);
        // console.log("response ", res.data.product);
        // console.log(id);
      } catch (error) {
        console.log(error);
      }
    };

    if (id) fetchingProduct();
  }, [id]);

  if (!id) return <div>No product id found in URL.</div>;
  if (!product) return <div>Loading...</div>;

  const information = {
    description: product.description || "No description available.",
   specification: product.specifiaction || "No specification available.",
    shipping_return:
      product.shippingReturn ||
      product.shiping ||
      product.return ||
      "No shipping & return info available.",
  };

  return (
    <div className="flex h-screen w-full bg-white my-4">
      <div className="h-full w-[50%]">
        <div className="h-[70%] w-full flex justify-center items-center rounded">
          <img className="h-[90%] w-[90%]" src={image3} alt="image" />
        </div>
        <div className="h-[25%] w-full flex justify-center items-center m-2 gap-2">
          {product.images.map((images, index) => (
            <MiniImageContainer key={index} image={images} />
          ))}
        </div>
      </div>
      <div className="h-full w-[50%]">
        <div className="capitalize text-4xl my-3">{product.name}</div>
        <div className="flex w-full mt-4">
          <div className="w-[50%] flex flex-col gap-5">
            <p>PKR {product.price}</p>
            <p className="">{product.description}</p>

            <div>
              <p className="flex gap-2">
                Current Rating :{" "}
                <span
                  className={
                    product.ratings >= 3.5 ? "text-green-600" : "text-red-500"
                  }
                >
                  {product.ratings}
                </span>
              </p>

              <Rating
                initialRating={product.ratings}
                emptySymbol={<FaRegStar color="gold" />}
                fullSymbol={<FaStar color="gold" />}
              />
            </div>
            <p
              className={
                product.stock === true ? "text-green-600" : "text-red-500"
              }
            >
              {product.stock === true
                ? " Stock Available"
                : "Stock Not Available"}
            </p>
          </div>
          <div className="w-[50%] flex  items-center justify-center">
            <div className="flex flex-col gap-3">
              <div className="flex gap-5 ">
                <p
                  className={
                    size === "S"
                      ? "p-2 border rounded-ee-2xl  hover:scale-115 cursor-pointer text-white bg-blue-700 hover:shadow-inner"
                      : "p-2 border rounded-ee-2xl  hover:scale-115 cursor-pointer hover:text-white hover:bg-blue-700 hover:shadow-inner"
                  }
                  onClick={() => setSize("S")}
                >
                  S
                </p>
                <p
                  className={
                    size === "M"
                      ? "p-2 border rounded-ee-2xl  hover:scale-115 cursor-pointer text-white bg-blue-700 hover:shadow-inner"
                      : "p-2 border rounded-ee-2xl  hover:scale-115 cursor-pointer hover:text-white hover:bg-blue-700 hover:shadow-inner"
                  }
                  onClick={() => setSize("M")}
                >
                  M
                </p>
              </div>
              <div className="flex gap-5">
                <p
                  className={
                    size === "L"
                      ? "p-2 border rounded-ee-2xl  hover:scale-115 cursor-pointer text-white bg-blue-700 hover:shadow-inner"
                      : "p-2 border rounded-ee-2xl  hover:scale-115 cursor-pointer hover:text-white hover:bg-blue-700 hover:shadow-inner"
                  }
                  onClick={() => setSize("L")}
                >
                  L
                </p>
                <p
                  className={
                    size === "XL"
                      ? "p-2 border rounded-ee-2xl  hover:scale-115 cursor-pointer text-white bg-blue-700 hover:shadow-inner"
                      : "p-2 border rounded-ee-2xl  hover:scale-115 cursor-pointer hover:text-white hover:bg-blue-700 hover:shadow-inner"
                  }
                  onClick={() => setSize("XL")}
                >
                  XL
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="m-3 flex flex-wrap gap-4">
          {qty === 0 ? (
            <button
              className="py-2 px-5 rounded   hover:scale-102 bg-blue-700 text-white cursor-pointer "
              onClick={() => addToCart(product,size,rating)}
            >
              Add to cart
            </button>
          ) : (
            <div className="flex items-center gap-1 mt-1 select-none ">
              <p className="text-x font-semibold ">Qty: </p>

              <FaMinus
                className="p-0.5 bg-amber-100 hover:bg-blue-700 hover:text-white cursor-pointer"
                onClick={() => decreaseQty(id)}
              />

              <p className="text-x mx-2 font-semibold">{qty}</p>

              <FaPlus
                className={`p-0.5 bg-amber-100 hover:bg-blue-700 hover:text-white cursor-pointer ${
                  qty === 20
                    ? "opacity-50 cursor-not-allowed hover:bg-amber-100 hover:text-black"
                    : ""
                }`}
                onClick={() => increaseQty(id)}
              />
            </div>
          )}
          <button className="py-2 px-5 rounded   hover:scale-102 bg-blue-700 text-white opacity-50 cursor-not-allowed ">
            {" "}
            ADD TO WHISHLIST
          </button>
          <div className="h-[30px] w-[30px] mt-2 hover:scale-102 cursor-pointer border-2 text-center">
            {" "}
            +{" "}
          </div>
        </div>
        <div>
          <div className="border-b-1 border-gray-400 w-[80%] mt-4 mb-2">
            <div>
              <button
                onClick={() => setInfo("description")}
                className={`py-2 px-8 hover:font-bold m-1 hover:scale-103 transform-3d capitalize cursor-pointer  border-b-3 ${
                  info === "description" ? "border-blue-700" : "border-none"
                }`}
              >
                description
              </button>
              <button
                onClick={() => setInfo("specification")}
                className={`py-2 px-8 hover:font-bold m-1 hover:scale-103 transform-3d capitalize cursor-pointer  border-b-3 ${
                  info === "specification" ? "border-blue-700" : "border-none"
                }`}
              >
                Specification
              </button>
              <button
                onClick={() => setInfo("shipping_return")}
                className={`py-2 px-8 hover:font-bold m-1 hover:scale-103 transform-3d capitalize cursor-pointer  border-b-3 ${
                  info === "shipping_return" ? "border-blue-700" : "border-none"
                }`}
              >
                Shaping and Return
              </button>
            </div>
            <div className="my-3 py-2">{information[info] || ""}</div>
          </div>
          <div>
            <div className="font-bold my-2">Customer Reviews</div>
            <div className="text-sm">
              Your Rating Matters:{" "}
              <Rating
                initialRating={rating}
                emptySymbol={<FaRegStar color="gold" />}
                fullSymbol={<FaStar color="gold" />}
                onChange={(rate) => setRating(rate)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniImageContainer({ image }) {
  return (
    <div className="h-[100px] w-[100px] rounded p-1 flex  border-2 border-gray-300">
      <img className="h-[100%] w-[100%] rounded" src={image2} alt="image" />
    </div>
  );
}

export default ProductDetails;
