const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

dotenv.config({ path: path.join(__dirname, "../.env") });

const createKayalAdmin = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error("MONGO_URI not configured in .env file");
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("🌱 Database connected...");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("kayal@0112", salt);

    // Upsert the user with email 'kayal@gmail.com'
    const result = await User.findOneAndUpdate(
      { email: "kayal@gmail.com" },
      {
        name: "Kayal Admin",
        email: "kayal@gmail.com",
        password: hashedPassword,
        role: "admin",
      },
      { upsert: true, new: true }
    );

    console.log("👤 Admin user kayal@gmail.com created or updated successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Failed to create admin user: ", error);
    process.exit(1);
  }
};

createKayalAdmin();
