import express from "express"
import { createCategory, getAllCategoryAndItsProducts,createProduct,getSingleCategory } from "../../controllers/products.controller.js"



const route = express.Router();

route.get("/getcategories",getAllCategoryAndItsProducts) // list products of a category
route.get("/",getSingleCategory)
route.post("/",createCategory) // to create product under category
route.post("/createproduct",createProduct)




export default route;
