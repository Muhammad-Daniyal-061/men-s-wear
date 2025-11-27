import Category from "../models/category.model.js"
import Product from "../models/productSchema.js";

// get all the existing categories 
const getCategoryProducts = async (req,res) => {

   try {

    const {name} = req.query;
    let query = {};
    
    if(name){
        query.categoryName = {$regex: name, $options:"i"} 
    }

    const categories = await Category.find(query);

    if(!categories || categories.length === 0){
        return res.status(404).json({message:"category not found"})
    }
    res.json(categories)
   } catch (error) {
    
    res.status(500).json({message: error.message})

   }
};


// get category by id
// const getCategoryById = async (req,res) => {
//     try {

//         const category = await Category.findById(req.params.id);

//         if(!category) return res.status(404).json({message:"category not found"})
        
//         res.json(category)
        

//     } catch (error) {
//         res.status(500).json({message: error.message})
//     }
// }


// create new category
const createCategoryProduct = async (req,res) => {

   try {

    const newCategory = await Category.create(req.body)
    if(!newCategory) {
        return res.status(500).json({message:"server error"})
    }
    res.status(201).json(newCategory)

   } catch (error) {
    res.status(400).json({message:error.message})
   }

}



const getAllTheCategories = async (req,res) => {

try {
    const allCategories = await Product.aggregate([
       {
        $group: {
          _id: "$category",           // group by category
          products: { $push: "$$ROOT" } // keep full product info (including original _id)
        }
      },
      {
        $project: {
          category: "$_id", // category name
          products: 1,      // include all products as-is
          _id: 0            // optional: hide the grouped _id field
        }
      }
    ])
    
    if(!allCategories) return res.status(500).json({message: "server error"})

    if(allCategories.length === 0) return res.status(404).json({message:"no category found"})

    // const category = allCategories.reduce((accumulator,currentValue)=>{
    //     accumulator += currentValue.category + currentValue.products
    //     return accumulator
    // },"")
    res.status(200).json({message:"OK",allCategories})

} catch (error) {
    console.log(error.message);
    res.status(500).json({message:error.message})
    ;
       
}
}




export {getCategoryProducts,createCategoryProduct,getAllTheCategories} 