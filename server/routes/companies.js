import { Router } from "express";
import Company from "../models/Company.js";
import { requireAuth } from "../middleware/auth.js";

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

export default router;
