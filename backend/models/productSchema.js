import mongoose from "mongoose"
import validator from "validator";


const productSchema = new mongoose.Schema({

    name:{type:String,required:true,index:true},
    category:{type:String,required:true,index:true},
    images:{type:[String],required:true,
        validate:{
            validator:function(v){
                return v.length > 0
            },
                message:"At least one image is required"
        }
    },
    price:{type:Number,required:true,
        validate:{
            validator:function(v){
                return v > 0
            },
            message: props => `${props.value} is not a valid price! Price must be greater than zero.`
        },
    },
    sizes:{
        type:[String],
        required:true
    },
    colors:{
        type:[String],
        required:true
    },
    description:{type:String,required:true},
    brand:{type:String,required:true},
    qty:{type:Number,required:true,min:1,max:10000},
    stock:{type:Boolean,required:true,
        validate:{
            validator:function (v){
                return (this.qty > 0 && v === true ) || (this.qty === 0 && v === false) 
            },
            message: `sttock must be true if qty > 0, otherwise false` 
        }
    },
    ratings:{type:Number,default:0,min:0,max:5, index:1},
    reviews: [{ 
        type: mongoose.Schema.Types.ObjectId,
        ref:"reviewModel",
    }],


},{timestamps:true})



const Product = mongoose.model("Product",productSchema)


export default Product;