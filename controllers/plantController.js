const Plant = require("../models/Plant");
const {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
} = require("../utils/fallbackStore");
const { createAuditLog } = require("../utils/logger");

const useFallback = () => process.env.MONGO_URI ? false : true;

const createPlant = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      currentPrice: req.body.currentPrice ?? req.body.basePrice,
    };

    if (useFallback()) {
      return res.status(201).json(createItem("plants", payload));
    }

    const plant = await Plant.create(payload);
    await createAuditLog(`Added new plant batch ${plant.batchNumber} (${plant.plantName})`, "plant");
    res.status(201).json(plant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPlants = async (req, res) => {
  try {
    if (useFallback()) {
      return res.status(200).json(getItems("plants"));
    }

    const plants = await Plant.find().sort({ createdAt: -1 });
    res.status(200).json(plants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPlantById = async (req, res) => {
  try {
    if (useFallback()) {
      const plant = getItemById("plants", req.params.id);
      return plant
        ? res.status(200).json(plant)
        : res.status(404).json({ message: "Plant not found" });
    }

    const plant = await Plant.findById(req.params.id);
    if (!plant) {
      return res.status(404).json({ message: "Plant not found" });
    }

    res.status(200).json(plant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePlant = async (req, res) => {
  try {
    if (useFallback()) {
      const updatedPlant = updateItem("plants", req.params.id, req.body);
      return updatedPlant
        ? res.status(200).json(updatedPlant)
        : res.status(404).json({ message: "Plant not found" });
    }

    const plant = await Plant.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!plant) {
      return res.status(404).json({ message: "Plant not found" });
    }

    await createAuditLog(`Updated plant batch ${plant.batchNumber} (${plant.plantName})`, "plant");

    res.status(200).json(plant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePlant = async (req, res) => {
  try {
    if (useFallback()) {
      const deleted = deleteItem("plants", req.params.id);
      return deleted
        ? res.status(200).json({ message: "Plant deleted successfully" })
        : res.status(404).json({ message: "Plant not found" });
    }

    const plant = await Plant.findByIdAndDelete(req.params.id);
    if (!plant) {
      return res.status(404).json({ message: "Plant not found" });
    }

    await createAuditLog(`Deleted plant batch ${plant.batchNumber} (${plant.plantName})`, "plant");

    res.status(200).json({ message: "Plant deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPlant,
  getPlants,
  getPlantById,
  updatePlant,
  deletePlant,
};