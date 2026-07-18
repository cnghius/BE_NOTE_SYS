import mongoose from "mongoose";
import env from "./env.js";

const databaseConfig = async () => {
  try {
    mongoose.set("returnDocument", "after");
    await mongoose.connect(env.DATABASE);
    console.log("MongoDB connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

export default databaseConfig;
