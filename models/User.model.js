import mongoose from "mongoose";
import { compare } from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
      validate: {
        validator: function (value) {
          return !/\s/.test(value); // no spaces allowed
        },
        message: "Username must not contain spaces.",
      },
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: [
        {
          validator: function (value) {
            // check format
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
          },
          message: "Invalid email format.",
        },
        {
          validator: function (value) {
            // allowed domains
            const allowedDomains = ["gmail.com", "proton.me", "yahoo.com"];
            const domain = value.split("@")[1];
            return allowedDomains.includes(domain);
          },
          message: () =>
            `Email domain must be one of: gmail.com, proton.me, yahoo.com.`,
        },
      ],
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
    },

    role: {
      type: String,
      enum: ["seller", "buyer", "admin"],
      default: "buyer",
    },
  },
  { timestamps: true }
);

userSchema.methods.comparePassword = async function (plainPassword) {
  return await compare(plainPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
