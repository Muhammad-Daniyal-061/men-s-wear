
import Admin from "../models/admin.model.js"



const registerAdmin = async (req,res) => {

    const {adminName, email, password} = req.body;

    if(!adminName || !email || !password ) return res.status(400).json({message:"All fields are required"})

    const existingAdmin = await Admin.findOne({email})

    if(existingAdmin) return res.status(400).json({message:"Adim already exists"})

   try {
     const admin = await Admin.create({adminName, email, password})
  

    res.status(201).json({message:"admin craeted successfully",admin})

   } catch (error) {

        res.status(400).json({message:error.message})

   }

}


const adminLoggin = async (req,res) => {
   try {

     const {email,password} = req.body;
     if(!email || !password) return res.status(404).json({message:"all fields are required"})

     const existingAdmin = await Admin.findOne({email})
       
     if(!existingAdmin) return res.status(404).json({message:"admin does not exists"})

     const isMatched = await existingAdmin.comparePassword(password)
     if(!isMatched){ return res.status(404).json({message:"invaild credentails"}) }

     res.status(201).json({message:"logged in"})
   } catch (error) {

      res.status(500).json({message:"server error " + error.message})

   }
}

export {registerAdmin,adminLoggin}