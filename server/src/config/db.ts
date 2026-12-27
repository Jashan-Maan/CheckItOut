import mongoose from "mongoose";
import { mongoUri } from "./envConfig.js";

export const connectDB = async () => {
  try {
    if (!mongoUri) {
      console.error("Mongo uri is not defined");
      process.exit(1);
    }
    await mongoose.connect(mongoUri);
    console.log("MongoDB is Connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
