import axios from "axios"
import { useEffect, useState } from "react";
import Card from "../../components/Card.jsx"



function Sneakers (){
    const [products, setProducts] = useState(null);
    const category = "Footwear";

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                
                const res = await axios.get(`http://localhost:4000/api/v1/products?category=${category}`);
                
               
                setProducts(res.data.products); 
            } catch (error) {
                console.error("Error fetching products:", error);
               
                setProducts([]); 
            }
        }
        fetchProducts();
    }, []); // Empty dependency array ensures this runs once on mount

    // --- Loading State ---
    if (products === null) {
        return (
            <div className="text-center p-8 text-xl font-medium text-gray-600">
                Loading products....
            </div>
        );
    }
    
    // --- Empty/No Products State ---
    if (products.length === 0) {
        return (
            <div className="text-center p-8 text-xl font-medium text-gray-600">
                No **{category}** products found.
            </div>
        );
    }

    
    

    // --- Render Products List using map ---
    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-8 border-b pb-3">
                👟 {category} Collection
            </h1>
            
            {/* The main use of map to iterate and render a grid of ProductCard components */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
               {
                products.map((item,index)=>(
                    <Card
                    key={index}
                    image={item.images[0]}
                    title={item.name}
                    price={item.price}
                    id={item._id}
                    product={item}
                    
                    />
                ))
               }
            </div>
        </div>
    );
}






export default Sneakers;