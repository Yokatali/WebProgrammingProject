import { Router } from "express";
import Company from "../models/Company.js";
import Application from "../models/Application.js";
import Review from "../models/Review.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

router.get("/", async (req, res) => {
  const { q, sector, city } = req.query;
  const filter = { status: "approved" };

  if (q) filter.name = { $regex: escapeRegex(q), $options: "i" };
  if (sector) filter.sector = sector;
  if (city) filter.city = city;

  const companies = await Company.find(filter).sort({ name: 1 });
  res.json(companies);
});

router.get("/filters", async (req, res) => {
  const [sectors, cities] = await Promise.all([
    Company.distinct("sector", { status: "approved" }),
    Company.distinct("city", { status: "approved" }),
  ]);
  res.json({
    sectors: sectors.filter(Boolean).sort(),
    cities: cities.filter(Boolean).sort(),
  });
});

router.get("/:id", async (req, res) => {
  const company = await Company.findById(req.params.id);
  if (!company || company.status !== "approved") {
    return res.status(404).json({ message: "Company not found" });
  }
  res.json(company);
});

router.post("/", async (req, res) => {
  const { name, sector, city, website } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Company name is required" });
  }

  const isAdmin = req.user.role === "admin";
  const company = await Company.create({
    name,
    sector,
    city,
    website,
    status: isAdmin ? "approved" : "pending",
    suggestedBy: isAdmin ? undefined : req.user._id,
  });

  res.status(201).json(company);
});

router.put("/:id", requireAdmin, async (req, res) => {
  const { name, sector, city, website, status } = req.body;
  const company = await Company.findByIdAndUpdate(
    req.params.id,
    { name, sector, city, website, status },
    { returnDocument: "after", runValidators: true },
  );
  if (!company) {
    return res.status(404).json({ message: "Company not found" });
  }
  res.json(company);
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const used = await Application.exists({ company: req.params.id });
  if (used) {
    return res
      .status(400)
      .json({ message: "Company has applications and cannot be deleted" });
  }

  const company = await Company.findByIdAndDelete(req.params.id);
  if (!company) {
    return res.status(404).json({ message: "Company not found" });
  }

  await Review.deleteMany({ company: company._id });
  res.json({ message: "Company deleted" });
});
router.post("/", async (req, res) => {
  const { name, sector, city, website } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Company name is required" });
  }

  const isAdmin = req.user.role === "admin";
  const company = await Company.create({
    name,
    sector,
    city,
    website,
    status: isAdmin ? "approved" : "pending",
    suggestedBy: isAdmin ? undefined : req.user._id,
  });

  res.status(201).json(company);
});

router.put("/:id", requireAdmin, async (req, res) => {
  const { name, sector, city, website, status } = req.body;
  const company = await Company.findByIdAndUpdate(
    req.params.id,
    { name, sector, city, website, status },
    { returnDocument: "after", runValidators: true },
  );
  if (!company) {
    return res.status(404).json({ message: "Company not found" });
  }
  res.json(company);
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const used = await Application.exists({ company: req.params.id });
  if (used) {
    return res
      .status(400)
      .json({ message: "Company has applications and cannot be deleted" });
  }

  const company = await Company.findByIdAndDelete(req.params.id);
  if (!company) {
    return res.status(404).json({ message: "Company not found" });
  }

  await Review.deleteMany({ company: company._id });
  res.json({ message: "Company deleted" });
});

export default router;
