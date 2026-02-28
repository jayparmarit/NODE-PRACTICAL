import User from "../model/userModel.js";
import { validationResult } from "express-validator";

// Get all users with search and pagination
export const listUsers = async (req, res) => {
  try {
    let search = req.query.search || "";
    let limit = parseInt(req.query.limit) || 5;
    let page = parseInt(req.query.page) || 1;

    // Build query for active users (status: true)
    let query = {
      status: true,
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } }
      ]
    };

    // Count total documents for pagination
    const total = await User.countDocuments(query);
    const totalPages = Math.ceil(total / limit);

    // Validate page number
    if (page > totalPages && totalPages > 0) {
      page = totalPages;
    }

    // Fetch users with pagination
    const users = await User.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ created_date: -1 });

    res.render("list", {
      users,
      totalPages,
      currentPage: page,
      search,
      limit,
      total
    });
  } catch (err) {
    console.error(err);
    res.status(500).render("error", { error: err.message });
  }
};

// Show add form
export const showAddForm = (req, res) => {
  res.render("add", { errors: [] });
};

// Create new user
export const createUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("add", { errors: errors.array() });
    }

    const { name, email, phone, image } = req.body;
    const currentDate = new Date().toLocaleString();

    const newUser = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      image: image || "https://via.placeholder.com/150",
      status: true,
      created_date: currentDate,
      updated_date: currentDate
    });

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).render("add", { 
      errors: [{ msg: err.message }] 
    });
  }
};

// Show edit form
export const showEditForm = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).render("404");
    }
    res.render("edit", { user, errors: [] });
  } catch (err) {
    console.error(err);
    res.status(500).render("error", { error: err.message });
  }
};

// Update user
export const updateUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).render("404");
    }

    if (!errors.isEmpty()) {
      return res.status(400).render("edit", { 
        user, 
        errors: errors.array() 
      });
    }

    const { name, email, phone, image } = req.body;
    const currentDate = new Date().toLocaleString();

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        phone: phone.trim(),
        image: image || user.image,
        updated_date: currentDate
      },
      { new: true, runValidators: true }
    );

    res.redirect("/");
  } catch (err) {
    console.error(err);
    const user = await User.findById(req.params.id);
    res.status(500).render("edit", { 
      user, 
      errors: [{ msg: err.message }] 
    });
  }
};

// Soft delete single user
export const softDeleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndUpdate(
      req.params.id,
      { status: false, updated_date: new Date().toLocaleString() },
      { new: true }
    );

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Soft delete multiple users
export const multiDeleteUsers = async (req, res) => {
  try {
    const ids = req.body.ids;

    if (!ids || ids.length === 0) {
      return res.redirect("/");
    }

    // Ensure ids is an array
    const idsArray = Array.isArray(ids) ? ids : [ids];

    await User.updateMany(
      { _id: { $in: idsArray } },
      { 
        status: false, 
        updated_date: new Date().toLocaleString() 
      }
    );

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Hard delete (optional - for admin use)
export const hardDeleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User permanently deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Search users
export const searchUsers = async (req, res) => {
  try {
    const search = req.query.search || "";
    const limit = parseInt(req.query.limit) || 5;
    const page = parseInt(req.query.page) || 1;

    const query = {
      status: true,
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } }
      ]
    };

    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};