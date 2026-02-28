import express from "express";
import mongoose from "mongoose";
import expressValidator from "express-validator";
import methodOverride from "method-override";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";
import userRoutes from "./routes/useRoutes.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(helmet());
app.use(express.static(path.join(__dirname, "public")));

// Set view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/crud_app")
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });

// Routes
app.use("/", userRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render("404");
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.statusCode || 500).json({ 
    message: error.message || "Internal server error" 
  });
});

const port = 5000;

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
