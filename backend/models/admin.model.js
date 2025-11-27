import mongoose, { mongo } from 'mongoose'
import bcrypt from "bcrypt"

const adminSchema = new mongoose.Schema({
    adminName: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        
    },
    password:{
        type:String,
        required:true,
    }
},{timestamps:true})



// hashing password before save password 
adminSchema.pre("save", async function  (next){

    if(!this.isModified("password")) return next();

   try {

     const salt = await bcrypt.genSalt(10) // generate salt
    this.password = await bcrypt.hash(this.password,salt) // hash password
    next();
   } catch (error) {
    
    next(error);

   }

});


// compare password 

adminSchema.methods.comparePassword = async function (enteredPassword)  {
    return await bcrypt.compare(enteredPassword,this.password)
}

const Admin = mongoose.model("Admin",adminSchema);



export default Admin;