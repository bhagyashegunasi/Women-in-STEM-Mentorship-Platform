const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const EMAIL = "bhagyashegunsi3@gmail.com";
const NEW_PASSWORD = "Test@1234"; // change this to whatever you want

mongoose.connect("mongodb://127.0.0.1:27017/women_in_stem").then(async () => {
  const hash = await bcrypt.hash(NEW_PASSWORD, 10);
  const result = await User.updateOne({ email: EMAIL }, { password: hash });
  console.log(result.matchedCount ? "Password updated" : "No user found with that email");
  process.exit();
}); 