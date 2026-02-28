import express from "express";
import { body } from "express-validator";
import * as userController from "../controller/useController.js";

const router = express.Router();

// Validation middleware
const validateUser = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters long"),
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email address")
    .normalizeEmail(),
  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone is required")
    .matches(/^[0-9]{10}$/)
    .withMessage("Phone must be exactly 10 digits"),
  body("image")
    .optional()
    .trim()
    .isURL()
    .withMessage("Please enter a valid image URL")
];

// Routes

// GET - Display all users with pagination and search
router.get("/", userController.listUsers);

// GET - Show add user form
router.get("/add", userController.showAddForm);

// POST - Create new user
router.post("/add", validateUser, userController.createUser);

// GET - Show edit form
router.get("/edit/:id", userController.showEditForm);

// PUT/POST - Update user (using method-override)
router.put("/edit/:id", validateUser, userController.updateUser);
router.post("/edit/:id", validateUser, userController.updateUser);

// GET/DELETE - Soft delete single user
router.get("/delete/:id", userController.softDeleteUser);
router.delete("/delete/:id", userController.softDeleteUser);

// POST - Soft delete multiple users
router.post("/multi-delete", userController.multiDeleteUsers);

// GET - Search API endpoint
router.get("/api/search", userController.searchUsers);

// Hard delete (optional - for permanent deletion)
router.delete("/hard-delete/:id", userController.hardDeleteUser);

export default router;
