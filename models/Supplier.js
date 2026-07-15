const mongoose = require("mongoose");

const supplierSchema = new mongoose.Schema(
  {
    supplierName: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      default: "",
    },

    rating: {
      type: Number,
      default: 4.5,
    },

    orders: {
      type: [
        {
          orderId: { type: String, required: true },
          date: { type: Date, default: Date.now },
          amount: { type: Number, required: true },
          status: { type: String, enum: ["Pending", "Delivered", "Cancelled"], default: "Pending" },
        }
      ],
      default: [],
    },

    purchaseHistory: {
      type: [
        {
          itemName: { type: String, required: true },
          quantity: { type: Number, required: true },
          cost: { type: Number, required: true },
          date: { type: Date, default: Date.now },
        }
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Supplier", supplierSchema);