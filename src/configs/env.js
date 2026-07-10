import dotenv from "dotenv"
dotenv.config()
export default {
    PORT: process.env.PORT || 3000,
    DATABASE: process.env.MONGO_URI,
    JWT_SECRET: process.env.JWT_SECRET 
}