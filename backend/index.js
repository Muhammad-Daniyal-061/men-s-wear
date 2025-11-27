import express from "express"
import dotenv from "dotenv"
import databaseConnection from "./db.js";
import userRoute from "./routes/v1/UserRoute.js"
import CategoryProducts from "./routes/v1/CategoriesRoutes.js"
import productsRoutes from "./routes/v1/ProductsRoutes.js"
import AdminRoutes from "./routes/v1//AdminRoute.js"
import getProductById from "./routes/v1/getProductBYId.js"
import cors from "cors"


// .env config 
dotenv.config();

const app = express();

// to parse json data
app.use(express.json());
// allow cross origin requests 
app.use(cors());

// assigning port
const PORT = process.env.PORT || 3000;

// connect mongo datebase
databaseConnection();


app.use("/api/v1/users",userRoute)
app.use("/api/v1/products",getProductById)

app.use("/api/v1/products",productsRoutes) // get all the categories of products or create category
// app.use("/api/v1/products/:category/products",CategoryProducts) // get specific category products 
app.use("/api/v1/categories",(req,res,next)=>{
    console.log("endpoint hit ");
    next()
    
},CategoryProducts)
app.use("/api/v1/admin",AdminRoutes);

// temporary route 
// app.get("/jeans",getSingleCategory)




// server setup 
app.listen(PORT,()=>{

    console.log(`server is listening on port ${PORT}`);
    

})





