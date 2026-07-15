const mongoose = require("mongoose");

const plantSchema = new mongoose.Schema(
  {
    plantName: {
      type: String,
      required: true,
      trim: true,
    },

    batchNumber: {
      type: String,
      required: true,
      unique: true,
    },

    batchDate: {
      type: Date,
      required: true,
    },

    stage: {
      type: String,
      enum: ["Sapling", "Semi-Mature", "Ready for Sale"],
      default: "Sapling",
    },

    quantity: {
      type: Number,
      required: true,
      min: 0,
    },

    basePrice: {
      type: Number,
      required: true,
    },

    currentPrice: {
      type: Number,
      required: true,
    },

    health: {
      type: String,
      enum: ["Healthy", "Needs Care", "Diseased"],
      default: "Healthy",
    },

    floweringSeason: {
      type: Boolean,
      default: false,
    },

    supplier: {
      type: String,
      required: true,
    },

    // New Commercial E-Commerce & Lifecyle Fields
    image: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "Indoor",
    },

    sunlight: {
      type: String,
      default: "Indirect Sunlight",
    },

    water: {
      type: String,
      default: "Moderate",
    },

    humidity: {
      type: String,
      default: "Medium",
    },

    fertilizer: {
      type: String,
      default: "Balanced Liquid Fertilizer",
    },

    growthSpeed: {
      type: String,
      default: "Medium",
    },

    airPurification: {
      type: Boolean,
      default: true,
    },

    petFriendly: {
      type: Boolean,
      default: false,
    },

    benefits: {
      type: [String],
      default: ["Purifies Air", "Reduces Stress", "Enhances Aesthetics"],
    },

    careInstructions: {
      type: [String],
      default: [
        "Water when the top 2 inches of soil feel dry.",
        "Keep in a spot with bright, indirect sunlight.",
        "Wipe leaves occasionally with a damp cloth to remove dust.",
      ],
    },

    growthTimeline: {
      type: [
        {
          date: { type: Date, default: Date.now },
          stage: { type: String, required: true },
          notes: { type: String, default: "" },
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Plant", plantSchema);