import mongoose from "mongoose";

export const STATUSES = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  location: { type: String, trim: true, maxlength: 100, default: "" },
  jobLink: { type: String, trim: true, default: "" },
  appliedDate: { type: Date, required: true, default: Date.now },
  status: { type: String, enum: STATUSES, default: "Applied" },
  notes: { type: String, trim: true, maxlength: 1000, default: "" }
}, { timestamps: true });

applicationSchema.index({ user: 1, appliedDate: -1 });
export default mongoose.model("Application", applicationSchema);
