import Product from "../models/productSchema.js"


// create a new product
const createCategory = async (req, res) => {
  // products?category=jeans&page=1&item=20

  



  

 
};




// get all products
const getAllCategoryAndItsProducts = async (req, res) => {

     try {

     const {page , pageItems} = req.query
   //   console.log(page,pageItems);
     const OffSet = (page - 1)*pageItems

     const totalItems = await Product.countDocuments()
   //   console.log(totalItems);
     
     

     const products = await Product.find()



  return  res.status(200).json({message:"get all the products",products: products})
    


   } catch (error) {
    return res.status(500).json({error: "internal server error",details : error.message})
    
   }

};



async function getSingleCategory(req, res) {

  try {

    const {category} = req.query;
    if(!category) return res.status(400).json({message:"Category is not defined"})

    const products = await Product.find({category:category})
   
    if(products.length === 0) return res.status(404).json({message:"products not found"})
    
      res.status(200).json({message:"product found successfully",products})
    
  } catch (error) {
    console.error(error)
    return res.status(500).json({error: "internal server error",details : error.message})

  }
}
    
  

const createProduct = async (req,res) => {

try {
   const {name,category,images,price,description,brand,qty,stock,ratings,review} = req.body

    if (
      name == null ||
      category == null ||
      images == null ||
      price == null ||
      description == null ||
      brand == null ||
      qty == null ||
      stock == null ||
      ratings == null ||
      review == null ||
      sizes == null ||
      colors == null
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

  if (!Array.isArray(images) || images.length === 0) {
      return res.status(400).json({ message: "At least one image is required" });
    }

const product = await Product.create({name,category,images,sizes,colors,price,description,brand,qty,stock,ratings,review})



res.status(201).json({message:"product is registered successfully",product})

} catch (error) {
  
  console.error(error)
  res.status(500).json({message:"product entry failed"})
}

 }




export { createCategory, getAllCategoryAndItsProducts ,getSingleCategory,createProduct};
