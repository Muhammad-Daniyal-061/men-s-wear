import Product from "../models/productSchema.js";



const productsById = async (req,res) => {

    const {productid} = req.params;
    
   
    
        
    
    try {
        if(!productid) return res.status(400).json({message:"productId is missing"})
    
    const product = await Product.findById(productid)

    if(!product) return res.status(404).json({message:"product not found"})

    res.status(200).json({message:"product found successfully",product})

    } catch (error) {
    
        console.error(error)
      
    }




}


export default productsById