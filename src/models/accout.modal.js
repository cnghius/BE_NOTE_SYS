import mongoose from "mongoose";
import './permission.model.js'
const usersSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
    unique: true
  },
   email: {
    type: String,
    unique: true,
    sparse: true,
  },
    password: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
    unique: true,
    sparse: true,
  },
  role: {
    type: [String],
     required: true,
  },
    roleSlugId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role"
    },
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active"
  },
});

export default  mongoose.model("Accout", usersSchema);
