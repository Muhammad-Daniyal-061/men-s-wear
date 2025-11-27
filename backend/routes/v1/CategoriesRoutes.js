import express from "express"
import {getCategoryProducts,createCategoryProduct,getAllTheCategories} from "../../controllers/category.controller.js"






const route = express.Router();



route.get("/",getCategoryProducts) // list all category product
route.post("/",createCategoryProduct) // create new category
route.get("/getallcategory",getAllTheCategories)




export default route;