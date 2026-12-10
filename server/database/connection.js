const mongoose = require("mongoose");

mongoose.set("strictQuery", false);

async function main() {
  const URI = process.env.MONGODB_URL;

  if (!URI) {
    console.error("MONGODB_URL is not set");
    process.exit(1);
  }

  try {
    await mongoose.connect(URI, { serverSelectionTimeoutMS: 5000 });
    console.log("DB connected successfully");
  } catch (err) {
    console.error("Database connection failed:", err.message);
    process.exit(1); // the failure is obvious in the Render logs
  }
}

module.exports = main();
