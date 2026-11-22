const mongoose = require("mongoose");

async function Connection() {
  try {
    await mongoose.connect(process.env.MONGODB, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("Database Connected");
  } catch (error) {
    console.error("Database Connection Error:", error.message);
  }
}

module.exports = Connection;
