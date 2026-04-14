const mongoose = require("mongoose");

const ContestantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    description: {
      type: String,
      default: "",
    },

    images: [
      {
        url: String,
        public_id: String,
      },
    ],

    votes: {
      type: Number,
      default: 0,
    },

    voters: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    isApproved: {
      type: Boolean,
      default: false,
    },

    category: {
      type: String,
      default: "general",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Contestant", ContestantSchema);
