import mongoose from "mongoose";
// import "./permission.js"

const authSchema = new mongoose.Schema({
//      fullName: {
//     type: String,
//     required: true,
//   },
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    unique: true,
    sparse: true,
  },
  
  password: {
    type: String,
    required: true,
    
  },
  role: {
    type: String,
    enum: ["admin", "manager", "customer"],
    default: "customer"
  },
//   roleSlugId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Role"
//   }
 
});

export default mongoose.model("auth", authSchema);
