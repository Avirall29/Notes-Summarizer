require("dotenv").config({ path: "./.env" });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dns = require("dns");

dns.setDefaultResultOrder("ipv4first");

const app = express();

console.log("ENV keys:", Object.keys(process.env));
app.use(cors({ origin: ["http://localhost:3000", "http://localhost:5000", "http://localhost:3002"] }));
app.use(express.json());

console.log("MONGO_URI:", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 30000
})
.then(() => console.log("MongoDB Connected 🚀"))
.catch(err => console.log("MongoDB Error:", err.message));

const summaryRoutes = require("./routes/summaryRoutes");
const historyRoutes = require("./routes/historyRoutes");
const quizRoutes = require("./routes/quizRoutes");
const authRoutes = require("./routes/authRoutes");
const progressRoutes = require("./routes/progressRoutes");
const askRoutes = require("./routes/askRoutes");
const flashcardsRoutes = require("./routes/flashcardsRoutes");

app.use("/api", progressRoutes);
app.use("/api", summaryRoutes);
app.use("/api", historyRoutes);
app.use("/api", quizRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", askRoutes);
app.use("/api", flashcardsRoutes);

app.get("/", (req, res) => {
  res.send("NeuroNotes API running 🚀");
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});