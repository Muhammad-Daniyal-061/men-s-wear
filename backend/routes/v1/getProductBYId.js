import express from "express"
import ProductById from "../../controllers/productsById.js"
const route = express.Router()






route.get("/:productid",ProductById)





export default route