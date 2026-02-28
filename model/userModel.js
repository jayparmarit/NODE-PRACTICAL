import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
      trim: true
    },
    image: {
      type: String,
      default: "https://via.placeholder.com/150"
    },
    status: {
      type: Boolean,
      default: true
    },
    created_date: {
      type: String,
      default: () => new Date().toLocaleString()
    },
    updated_date: {
      type: String,
      default: () => new Date().toLocaleString()
    }
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;