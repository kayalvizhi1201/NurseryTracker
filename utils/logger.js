const Log = require("../models/Log");

const createAuditLog = async (action, type) => {
  try {
    if (process.env.MONGO_URI) {
      await Log.create({ action, type });
      console.log(`[AUDIT LOG] ${action} (${type})`);
    } else {
      console.log(`[MOCK AUDIT LOG] ${action} (${type})`);
    }
  } catch (err) {
    console.error("Failed to write audit log:", err.message);
  }
};

module.exports = { createAuditLog };
