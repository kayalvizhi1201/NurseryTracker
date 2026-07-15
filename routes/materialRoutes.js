const express = require("express");

const router = express.Router();

const {
  createMaterial,
  getMaterials,
  getMaterialById,
  updateMaterial,
  deleteMaterial,
} = require("../controllers/materialController");

// Create Material
router.post("/", createMaterial);

// Get All Materials
router.get("/", getMaterials);

// Get Material By ID
router.get("/:id", getMaterialById);

// Update Material
router.put("/:id", updateMaterial);

// Delete Material
router.delete("/:id", deleteMaterial);

module.exports = router;