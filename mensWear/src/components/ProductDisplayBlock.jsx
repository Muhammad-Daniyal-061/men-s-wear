import React, { useRef } from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import Card from "../components/Card";
import "./ProductDisplayBlock.css";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import {fetchHomeData} from "../services/homeService.js"

export default function ProductDisplayBlock() {
  // const [category, setCategory] = useState(null);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["home"],
    queryFn: fetchHomeData,
    staleTime: 1000 * 60 * 5, // cache for 5 minutes
  });

  const scrollRef = useRef([]);

  const handleScroll = (index, direction) => {
    const scrollContainer = scrollRef.current[index];
    if (scrollContainer) {
      const scroll = 400;
      scrollContainer.scrollBy({
        left: direction === "left" ? -scroll : +scroll,
        behavior: "smooth",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="text-center p-8 text-xl font-medium text-gray-600">
        Loading products....
      </div>
    );
  }

  // --- Empty/No Products State ---
  if (!data || !data.allCategories || data.allCategories.length === 0) {
    return (
      <div className="text-center p-8 text-xl font-medium text-gray-600">
        No **{category}** products found.
      </div>
    );
  }

  if (isError) return <p>Something went wrong.</p>;
  return (
    <>
      <div className="flex  h-full  flex-col  w-full gap-6 overflow-x-hidden">
        {data.allCategories.map((item, index) => (
          <div
            key={index}
            className="flex flex-col rounded shadow-white shadow-2xl "
          >
            <div className="flex justify-between">
              <h1 className="text-2xl font-medium">{item.category}</h1>
              <div className="flex gap-3">
                <ArrowBackIosIcon
                  className="cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => handleScroll(index, "left")}
                />
                <ArrowForwardIosIcon
                  className="cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => handleScroll(index, "right")}
                />
              </div>
            </div>

            <div
              ref={(el) => (scrollRef.current[index] = el)}
              className="flex gap-6 overflow-x-scroll scroll-smooth hide-scrollbar"
            >
              {item.products.map((product, index) => (
                <div key={index} className=" flex flex-wrap h-full  w-full">
                  <Card
                    image={product.images[0]}
                    title={product.name}
                    price={product.price}
                    id={product._id}
                    product={product}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
