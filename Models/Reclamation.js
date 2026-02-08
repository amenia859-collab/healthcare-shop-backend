const mongoose = require("mongoose");

const reclamationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    message: {
      type: String,
      required: true,
    },
    orderId: {
      type: String,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Reclamation", reclamationSchema);
