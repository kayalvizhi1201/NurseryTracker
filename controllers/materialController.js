const Material = require("../models/Material");
const {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
} = require("../utils/fallbackStore");
const { createAuditLog } = require("../utils/logger");

const useFallback = () => process.env.MONGO_URI ? false : true;

const createMaterial = async (req, res) => {
  try {
    if (useFallback()) {
      return res.status(201).json(createItem("materials", req.body));
    }

    const material = await Material.create(req.body);
    await createAuditLog(`Created material ${material.materialName} (${material.quantity} ${material.unit})`, "material");
    if (material.quantity < 50) {
      await createAuditLog(`Low stock alert: ${material.materialName}`, "alert");
    }
    res.status(201).json(material);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMaterials = async (req, res) => {
  try {
    if (useFallback()) {
      return res.status(200).json(getItems("materials"));
    }

    const materials = await Material.find().sort({ createdAt: -1 });
    res.status(200).json(materials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMaterialById = async (req, res) => {
  try {
    if (useFallback()) {
      const material = getItemById("materials", req.params.id);
      return material
        ? res.status(200).json(material)
        : res.status(404).json({ message: "Material not found" });
    }

    const material = await Material.findById(req.params.id);
    if (!material) {
      return res.status(404).json({ message: "Material not found" });
    }

    res.status(200).json(material);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMaterial = async (req, res) => {
  try {
    if (useFallback()) {
      const updatedMaterial = updateItem("materials", req.params.id, req.body);
      return updatedMaterial
        ? res.status(200).json(updatedMaterial)
        : res.status(404).json({ message: "Material not found" });
    }

    const oldMaterial = await Material.findById(req.params.id);
    const material = await Material.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!material) {
      return res.status(404).json({ message: "Material not found" });
    }

    const diff = Number(material.quantity || 0) - Number(oldMaterial ? oldMaterial.quantity : 0);
    if (diff > 0) {
      await createAuditLog(`${material.materialName} stock refilled (${diff} ${material.unit})`, "material");
    } else if (diff < 0) {
      await createAuditLog(`${material.materialName} stock deducted (${Math.abs(diff)} ${material.unit})`, "material");
    } else {
      await createAuditLog(`Updated material details for ${material.materialName}`, "material");
    }

    if (Number(material.quantity || 0) < 50 && (!oldMaterial || Number(oldMaterial.quantity || 0) >= 50)) {
      await createAuditLog(`Low stock alert: ${material.materialName}`, "alert");
    }

    res.status(200).json(material);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteMaterial = async (req, res) => {
  try {
    if (useFallback()) {
      const deleted = deleteItem("materials", req.params.id);
      return deleted
        ? res.status(200).json({ message: "Material deleted successfully" })
        : res.status(404).json({ message: "Material not found" });
    }

    const material = await Material.findByIdAndDelete(req.params.id);
    if (!material) {
      return res.status(404).json({ message: "Material not found" });
    }

    await createAuditLog(`Deleted material ${material.materialName}`, "material");

    res.status(200).json({ message: "Material deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createMaterial,
  getMaterials,
  getMaterialById,
  updateMaterial,
  deleteMaterial,
};