import mongoose from "mongoose"



const reviewSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    comment:{type:String,required:true,max:300},
    rating:{type:Number,required:true,min:1,max:5},
    images:{type:[String],
        validate:{
            validator:function (v){
                return v.length <= 3
            },
            message:"Maximum 3 images are allowed"
        }
    },
})



const Review = mongoose.model("Reviews",reviewSchema)


export default Review;