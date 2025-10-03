import express from "express";
import cors from "cors";
import "dotenv/config";
import apiRoutes from "./routes.js";

// Inisialisasi express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware global
app.use(cors());
app.use(express.json());

// Gunakan semua rute dari file routes.js
// Saya tambahkan prefix /api agar lebih rapi
app.use("/api", apiRoutes);

// Entry point server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
