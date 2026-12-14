import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";

// Initialize Express App
const app = express();

// Connect Database
await connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/health", (req, res) => res.json({ ok: true }));
app.use("/api/user", userRouter);
app.use("/api/owner", ownerRouter);
app.use("/api/bookings", bookingRouter);

const clientDirectory = fileURLToPath(new URL("../client/dist/", import.meta.url));
const clientIndex = fileURLToPath(new URL("../client/dist/index.html", import.meta.url));
if (process.env.NODE_ENV === "production" && existsSync(clientIndex)) {
  app.use(express.static(clientDirectory));
  app.get(/^(?!\/api(?:\/|$)|\/assets(?:\/|$)).*/, (req, res) => res.sendFile(clientIndex));
} else {
  app.get("/", (req, res) => res.send("Server is running"));
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT} => http://localhost:${PORT} 🚀`)
);
