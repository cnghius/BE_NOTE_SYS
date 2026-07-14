import mongoose from "mongoose";

const ParentCategorySchema = new mongoose.Schema(
  {
    nameParent: {
      type: String,
      required: true,
      unique: true,
    },
    codeParent: {
      type: String,
      required: true,
      unique: true,
    },
    descriptionParent: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const ParentCategory =
  mongoose.models.ParentCategory ||
  mongoose.model("ParentCategory", ParentCategorySchema);

export default ParentCategory;
