import { Router } from "express";
import mongoose from "mongoose";
import Review from "../models/Review.js";
import Company from "../models/Company.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const { company } = req.query;
  if (!company || !mongoose.isValidObjectId(company)) {
    return res.status(400).json({ message: "Company id is required" });
  }

  const reviews = await Review.find({ company })
    .populate("user", "name")
    .sort({ createdAt: -1 });

  const [stats] = await Review.aggregate([
    { $match: { company: new mongoose.Types.ObjectId(company) } },
    { $group: { _id: null, average: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);

  res.json({
    average: stats ? Math.round(stats.average * 10) / 10 : 0,
    count: stats ? stats.count : 0,
    reviews,
  });
});

router.post("/", async (req, res) => {
  const { company, rating, department, internshipYear, paid, comment } = req.body;

  if (!company || !(await Company.exists({ _id: company, status: "approved" }))) {
    return res.status(400).json({ message: "Please choose a valid company" });
  }

  const already = await Review.exists({ user: req.user._id, company });
  if (already) {
    return res.status(400).json({ message: "You have already reviewed this company" });
  }

  const review = await Review.create({
    user: req.user._id,
    company,
    rating,
    department,
    internshipYear,
    paid,
    comment,
  });

  await review.populate("user", "name");
  res.status(201).json(review);
});

router.put("/:id", async (req, res) => {
  const review = await Review.findOne({ _id: req.params.id, user: req.user._id });
  if (!review) {
    return res.status(404).json({ message: "Review not found" });
  }

  const fields = ["rating", "department", "internshipYear", "paid", "comment"];
  for (const field of fields) {
    if (req.body[field] !== undefined) {
      review[field] = req.body[field];
    }
  }
  await review.save();
  await review.populate("user", "name");
  res.json(review);
});

router.delete("/:id", async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) {
    return res.status(404).json({ message: "Review not found" });
  }

  const isOwner = review.user.equals(req.user._id);
  const isAdmin = req.user.role === "admin";
  if (!isOwner && !isAdmin) {
    return res.status(403).json({ message: "You can only delete your own review" });
  }

  await review.deleteOne();
  res.json({ message: "Review deleted" });
});

export default router;
