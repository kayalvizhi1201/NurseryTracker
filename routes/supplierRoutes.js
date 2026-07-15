const express = require("express");

const router = express.Router();

const {
  createSupplier,
  getSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier,
} = require("../controllers/supplierController");

// Create Supplier
router.post("/", createSupplier);

// Get All Suppliers
router.get("/", getSuppliers);

// Get Supplier By ID
router.get("/:id", getSupplierById);

// Update Supplier
router.put("/:id", updateSupplier);

// Delete Supplier
router.delete("/:id", deleteSupplier);

module.exports = router;