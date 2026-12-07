import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import Company from "./models/Company.js";

const companies = [
  {
    name: "Aselsan",
    sector: "Defense",
    city: "Ankara",
    website: "https://www.aselsan.com",
  },
  {
    name: "Baykar",
    sector: "Defense",
    city: "Istanbul",
    website: "https://baykartech.com",
  },
  {
    name: "Havelsan",
    sector: "Software",
    city: "Ankara",
    website: "https://www.havelsan.com.tr",
  },
  {
    name: "Turkcell",
    sector: "Telecom",
    city: "Istanbul",
    website: "https://www.turkcell.com.tr",
  },
  {
    name: "Trendyol",
    sector: "E-commerce",
    city: "Istanbul",
    website: "https://www.trendyol.com",
  },
  {
    name: "Getir",
    sector: "Technology",
    city: "Istanbul",
    website: "https://getir.com",
  },
  {
    name: "Arcelik",
    sector: "Manufacturing",
    city: "Istanbul",
    website: "https://www.arcelik.com.tr",
  },
  {
    name: "Garanti BBVA Technology",
    sector: "Finance",
    city: "Istanbul",
    website: "https://www.garantibbvateknoloji.com.tr",
  },
];

async function seed() {
  await connectDB();

  const email = process.env.ADMIN_EMAIL;
  const existingAdmin = await User.findOne({ email });
  if (existingAdmin) {
    console.log("Admin already exists");
  } else {
    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await User.create({ name: "Admin", email, passwordHash, role: "admin" });
    console.log("Admin user created");
  }

  let added = 0;
  for (const company of companies) {
    const exists = await Company.findOne({ name: company.name });
    if (!exists) {
      await Company.create({ ...company, status: "approved" });
      added++;
    }
  }
  console.log(`${added} companies added`);
}

try {
  await seed();
} catch (err) {
  console.error("Seed failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
