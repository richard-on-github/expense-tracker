import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB, logger } from "./src/config/index.js";
import { notFound, errorHandler } from "./src/middlewares/index.js";
import apiRoutes from "./src/routes/index.js";

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // To parse JSON bodies
app.use(express.urlencoded({ extended: true }));

// Log requests (optional, but good for debugging)
app.use((req, res, next) => {
  logger.info(`Incoming Request: ${req.method} ${req.originalUrl}`);
  next();
});

// API Routes
app.use("/api/v1", apiRoutes);

// Status check route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  logger.info(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);
