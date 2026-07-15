const express = require("express");
const router = express.Router();

const {
  createPlant,
  getPlants,
  getPlantById,
  updatePlant,
  deletePlant,
} = require("../controllers/plantController");

// Create a new plant
router.post("/", createPlant);

// Get all plants
router.get("/", getPlants);

// Get a single plant by ID
router.get("/:id", getPlantById);

// Update a plant
router.put("/:id", updatePlant);

// Delete a plant
router.delete("/:id", deletePlant);

module.exports = router;