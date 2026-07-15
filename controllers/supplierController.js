const Supplier = require("../models/Supplier");
const {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
} = require("../utils/fallbackStore");
const { createAuditLog } = require("../utils/logger");

const useFallback = () => process.env.MONGO_URI ? false : true;

const createSupplier = async (req, res) => {
  try {
    if (useFallback()) {
      return res.status(201).json(createItem("suppliers", req.body));
    }

    const supplier = await Supplier.create(req.body);
    await createAuditLog(`Added supplier ${supplier.supplierName}`, "supplier");
    res.status(201).json(supplier);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSuppliers = async (req, res) => {
  try {
    if (useFallback()) {
      return res.status(200).json(getItems("suppliers"));
    }

    const suppliers = await Supplier.find().sort({ createdAt: -1 });
    res.status(200).json(suppliers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSupplierById = async (req, res) => {
  try {
    if (useFallback()) {
      const supplier = getItemById("suppliers", req.params.id);
      return supplier
        ? res.status(200).json(supplier)
        : res.status(404).json({ message: "Supplier not found" });
    }

    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    res.status(200).json(supplier);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateSupplier = async (req, res) => {
  try {
    if (useFallback()) {
      const updatedSupplier = updateItem("suppliers", req.params.id, req.body);
      return updatedSupplier
        ? res.status(200).json(updatedSupplier)
        : res.status(404).json({ message: "Supplier not found" });
    }

    const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    await createAuditLog(`Updated supplier details for ${supplier.supplierName}`, "supplier");

    res.status(200).json(supplier);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteSupplier = async (req, res) => {
  try {
    if (useFallback()) {
      const deleted = deleteItem("suppliers", req.params.id);
      return deleted
        ? res.status(200).json({ message: "Supplier deleted successfully" })
        : res.status(404).json({ message: "Supplier not found" });
    }

    const supplier = await Supplier.findByIdAndDelete(req.params.id);
    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    await createAuditLog(`Deleted supplier ${supplier.supplierName}`, "supplier");

    res.status(200).json({ message: "Supplier deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSupplier,
  getSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier,
};