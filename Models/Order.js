const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    products: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        name: String,
        quantity: Number,
        price: Number,
      },
    ],
    total: {
      type: Number,
      required: true,
    },
    delivery: {
      nom: String,
      prenom: String,
      adresse: String,
      telephone: String,
    },
    paymentMethod: {
      type: String,
      default: "cod",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
