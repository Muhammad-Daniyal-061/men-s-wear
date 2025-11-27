import mongoose from "mongoose"


const databaseConnection = async () => {
    try {
         mongoose.connect(`mongodb://localhost:27017/kharido`)
        console.log(`kharido database connected`);




    } catch (error) {
        console.log(`database connection failed`);
        process.exit(1);
    }


}





export default databaseConnection;