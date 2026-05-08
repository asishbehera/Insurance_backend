// models/user.model.js

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      trim: true
    },
    dob: Date,
    address: String,
    phoneNumber: String,
    state: String,
    zipCode: String,
    email: {
      type: String,
      index: true
    },
    gender: String,
    userType: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);