import { Router } from "express";
import User from "../models/User.js";
import Company from "../models/Company.js";
import Review from "../models/Review.js";
import Application from "../models/Application.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { publicUser } from "./auth.js";

const router = Router();

router.use(requireAuth, requireAdmin);

router.get("/users", async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users.map(publicUser));
});

router.get("/companies", async (req, res) => {
  const { status } = req.query;
  const filter = {};
  if (status === "pending" || status === "approved") filter.status = status;

  const companies = await Company.find(filter)
    .populate("suggestedBy", "name email")
    .sort({ status: -1, name: 1 });
  res.json(companies);
});

router.get("/reviews", async (req, res) => {
  const reviews = await Review.find()
    .populate("user", "name email")
    .populate("company", "name")
    .sort({ createdAt: -1 });
  res.json(reviews);
});

router.get("/stats", async (req, res) => {
  const [users, companies, pending, reviews, applications] = await Promise.all([
    User.countDocuments(),
    Company.countDocuments({ status: "approved" }),
    Company.countDocuments({ status: "pending" }),
    Review.countDocuments(),
    Application.countDocuments(),
  ]);
  res.json({ users, companies, pending, reviews, applications });
});

export default router;
