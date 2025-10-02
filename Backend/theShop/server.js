// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

// ✅ load dotenv BEFORE using process.env
dotenv.config();

console.log("MONGO_URI:", process.env.MONGO_URI); // should print your encoded URI

const app = express();
app.use(express.json());

// Connect to MongoDB Atlas
const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
  console.error("❌ MONGO_URI is not defined. Check your .env file!");
  process.exit(1); // stop server
}

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Error:", err.message));

app.get("/", (req, res) => {
  res.send("Backend is running...");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
