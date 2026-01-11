const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
  street: String,
  city: String,
  state: String,
  zip: String,
  country: String,
});

const userSchema = new mongoose.Schema({
  username: {
    Type: String,
    required: true,
    unique: true,
  },
  email: {
    Type: String,
    required: true,
    unique: true,
  },
  passwordHash: {
    Type: String,
  },
  fullName: {
    firstName: { Type: String, required: true },
    lastName: { Type: String, required: true },
  },
  role: {
    Type: String,
    enum: ["user", "seller"],
    default: "user",
  },
  addresses: [addressSchema],
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
