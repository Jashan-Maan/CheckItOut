import mongoose from "mongoose";

export const connecDB = async ()=>{
    try{
        const MONGO_URI=process.env.MONGO_URI;
        if(!MONGO_URI){
            console.error("Mongo uri is not defined");
            process.exit(1);
        }
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB is Connected");
    }catch(err){
        console.error(err);
        process.exit(1);
    }
}