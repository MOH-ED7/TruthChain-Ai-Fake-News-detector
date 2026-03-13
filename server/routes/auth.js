import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { env } from "../config/env.js";
import { requireAuth } from "../middleware/auth.js";
import {
  memoryCreateUser,
  memoryFindUserByEmail,
  memoryFindUserById,
  memoryUpdateUser,
} from "../store/memoryStore.js";

const router = express.Router();

function buildToken(user) {
  const userId = user._id?.toString?.() || user.id;
  return jwt.sign(
    {
      id: userId,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    env.jwtSecret,
    { expiresIn: "7d" }
  );
}

function toPublicUser(user) {
  return {
    id: user._id?.toString?.() || user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required." });
    }

    const normalizedEmail = email.toLowerCase().trim();
    let existing = null;
    try {
      existing = await User.findOne({ email: normalizedEmail });
    } catch {
      existing = memoryFindUserByEmail(normalizedEmail);
    }
    if (existing) {
      return res.status(409).json({ message: "Email already registered." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    let user;
    try {
      user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        passwordHash,
        role: "user",
      });
    } catch {
      user = memoryCreateUser({
        name: name.trim(),
        email: normalizedEmail,
        passwordHash,
        role: "user",
      });
    }

    const token = buildToken(user);
    return res.status(201).json({
      token,
      user: toPublicUser(user),
    });
  } catch (error) {
    return res.status(500).json({ message: "Signup failed." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const normalizedEmail = email.toLowerCase().trim();
    let user = null;
    try {
      user = await User.findOne({ email: normalizedEmail });
    } catch {
      user = memoryFindUserByEmail(normalizedEmail);
    }
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = buildToken(user);
    return res.status(200).json({
      token,
      user: toPublicUser(user),
    });
  } catch {
    return res.status(500).json({ message: "Login failed." });
  }
});

router.post("/google", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const normalizedName = String(name || "Google User").trim() || "Google User";

    let user = null;
    try {
      user = await User.findOne({ email: normalizedEmail });
    } catch {
      user = memoryFindUserByEmail(normalizedEmail);
    }

    if (!user) {
      const passwordHash = await bcrypt.hash(`google_${Date.now()}_${Math.random()}`, 10);
      try {
        user = await User.create({
          name: normalizedName,
          email: normalizedEmail,
          passwordHash,
          role: "user",
        });
      } catch {
        user = memoryCreateUser({
          name: normalizedName,
          email: normalizedEmail,
          passwordHash,
          role: "user",
        });
      }
    }

    const token = buildToken(user);
    return res.status(200).json({
      token,
      user: toPublicUser(user),
    });
  } catch {
    return res.status(500).json({ message: "Google login failed." });
  }
});

router.get("/me", requireAuth, async (req, res) => {
  try {
    let user = null;
    try {
      user = await User.findById(req.user.id).lean();
    } catch {
      user = memoryFindUserById(req.user.id);
    }
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({
      user: toPublicUser(user),
    });
  } catch {
    return res.status(500).json({ message: "Failed to load profile." });
  }
});

router.patch("/me", requireAuth, async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required." });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const normalizedName = String(name).trim();

    let existing = null;
    try {
      existing = await User.findOne({
        _id: { $ne: req.user.id },
        email: normalizedEmail,
      });
    } catch {
      const candidate = memoryFindUserByEmail(normalizedEmail);
      if (candidate && candidate.id !== req.user.id) {
        existing = candidate;
      }
    }
    if (existing) {
      return res.status(409).json({ message: "Email already in use." });
    }

    let updated = null;
    try {
      updated = await User.findByIdAndUpdate(
        req.user.id,
        { name: normalizedName, email: normalizedEmail },
        { new: true, runValidators: true }
      );
    } catch {
      updated = memoryUpdateUser(req.user.id, { name: normalizedName, email: normalizedEmail });
    }
    if (!updated) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({
      user: toPublicUser(updated),
    });
  } catch {
    return res.status(500).json({ message: "Failed to update profile." });
  }
});

export default router;
