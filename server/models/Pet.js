const mongoose = require("mongoose");

const Pet = mongoose.model(
  "Pet",
  new mongoose.Schema(
    {
      name: { type: String, required: true },
      age: { type: Number, required: true },
      color: { type: String, required: true },
      image: { type: String, required: true },
      available: { type: Boolean, required: true },
    },
    { timestamps: true },
  ),
);

module.exports = Pet;
