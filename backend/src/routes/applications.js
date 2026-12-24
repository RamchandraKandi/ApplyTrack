import { Router } from "express";
import mongoose from "mongoose";
import Application, { STATUSES } from "../models/Application.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

function validate(body) {
  const company = String(body.company || "").trim();
  const role = String(body.role || "").trim();
  const status = body.status || "Applied";
  if (!company || company.length > 100) return "Company is required and must be under 100 characters.";
  if (!role || role.length > 100) return "Role is required and must be under 100 characters.";
  if (!STATUSES.includes(status)) return "Choose a valid application status.";
  if (body.jobLink && !/^https?:\/\/\S+$/i.test(body.jobLink)) return "Job link must start with http:// or https://.";
  if (body.notes && String(body.notes).length > 1000) return "Notes must be under 1000 characters.";
  return null;
}

router.get("/", async (req, res, next) => {
  try {
    const filter = { user: req.userId };
    if (req.query.status && req.query.status !== "All") {
      if (!STATUSES.includes(req.query.status)) return res.status(400).json({ message: "Invalid status filter." });
      filter.status = req.query.status;
    }
    if (req.query.search) {
      const term = String(req.query.search).trim().slice(0, 80);
      filter.$or = [
        { company: { $regex: term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
        { role: { $regex: term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }
      ];
    }
    const applications = await Application.find(filter).sort({ appliedDate: -1, createdAt: -1 });
    res.json({ applications });
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const problem = validate(req.body);
    if (problem) return res.status(400).json({ message: problem });
    const application = await Application.create({
      user: req.userId,
      company: req.body.company,
      role: req.body.role,
      location: req.body.location || "",
      jobLink: req.body.jobLink || "",
      appliedDate: req.body.appliedDate || new Date(),
      status: req.body.status || "Applied",
      notes: req.body.notes || ""
    });
    res.status(201).json({ application });
  } catch (error) { next(error); }
});

router.patch("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid application ID." });
    const problem = validate({ ...req.body, company: req.body.company ?? "valid", role: req.body.role ?? "valid" });
    if (problem) return res.status(400).json({ message: problem });
    const allowed = ["company", "role", "location", "jobLink", "appliedDate", "status", "notes"];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.userId }, updates, { new: true, runValidators: true }
    );
    if (!application) return res.status(404).json({ message: "Application not found." });
    res.json({ application });
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid application ID." });
    const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!application) return res.status(404).json({ message: "Application not found." });
    res.json({ message: "Application deleted successfully." });
  } catch (error) { next(error); }
});

export default router;
