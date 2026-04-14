const mongoose = require("mongoose");
const User = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String },
    password: { type: String },
  },
  { timestamps: true },
);

const UserSchema = mongoose.model("User", User);
module.exports = UserSchema;
