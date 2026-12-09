import { Router } from "express";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";
import { publicUser } from "./auth.js";

const router = Router();

router.use(requireAuth);

router.put("/me", async (req, res) => {
  const { name, department, year, currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select("+passwordHash");

  if (name !== undefined) user.name = name;
  if (department !== undefined) user.department = department;
  if (year !== undefined) user.year = year || undefined;

  if (newPassword) {
    if (newPassword.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    const match = await bcrypt.compare(currentPassword || "", user.passwordHash);
    if (!match) {
      return res.status(400).json({ message: "Current password is wrong" });
    }
    user.passwordHash = await bcrypt.hash(newPassword, 10);
  }

  await user.save();
  res.json({ user: publicUser(user) });
});

export default router;
