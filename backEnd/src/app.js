import express from "express";
import leadRoutes from "./routes/leadRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";

const app = express();
app.use(cors({ origin: ["http://localhost:5173", "https://lead-management-system-rust.vercel.app/"] }));
app.use(express.json());
app.use("/api/leads", leadRoutes);
app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
  res.send("Lead Management System API is running");
});

export default app;