
const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/", protect, async (req, res) => {
  try {
    const complaint = await Complaint.create({
      user: req.user._id,
      title: req.body.title,
      description: req.body.description,
    });
    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/", protect, adminOnly, async (req, res) => {
  const complaints = await Complaint.find().populate("user", "name email");
  res.json(complaints);
});

router.put("/:id/resolve", protect, adminOnly, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    complaint.status = "Resolved";
    await complaint.save();
    res.json({ message: "Complaint resolved successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

