const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    price: Number,
    category: String,
    stock: Number,
    imageUrl: String,
    caracteristiques: [String],
    utilisation: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", ProductSchema);
