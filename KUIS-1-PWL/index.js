require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const bukuRoutes = require("./routes/bukuRoutes");
const peminjamanRoutes = require("./routes/peminjamanRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/buku", bukuRoutes);
app.use("/api/peminjaman", peminjamanRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Basic Route
app.get("/", (req, res) => {
  res.send("API Kuis PWL Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});