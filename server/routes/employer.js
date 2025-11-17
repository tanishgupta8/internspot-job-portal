const express = require("express");
const router = express.Router();
const Job = require("../models/job");

// GET: Check authentication for posting job
router.get("/check-auth", (req, res) => {
  if (!req.session.user || req.session.user.role !== "employer") {
    return res.status(401).json({ success: false, message: "Authentication required" });
  }
  res.json({ success: true, user: req.session.user });
});

// POST: Create New Job
router.post("/post-job", async (req, res) => {
  if (!req.session.user || req.session.user.role !== "employer") {
    return res.status(401).json({ success: false, message: "Employer authentication required" });
  }

  try {
    const {
      title,
      company,
      location,
      description,
      requirements,
      salary,
      technologyStack,
    } = req.body;

    if (!title || !company || !location || !description || !technologyStack) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const newJob = new Job({
      title,
      company,
      location,
      description,
      requirements,
      salary,
      technologyStack: technologyStack.split(",").map((t) => t.trim()),
      user: req.session.user.id,
    });

    await newJob.save();
    res.json({ 
      success: true, 
      message: "Job posted successfully",
      job: newJob
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error posting job: " + error.message });
  }
});

// GET: Manage Applications (only pending)
router.get("/manage-applications", async (req, res) => {
  if (!req.session.user || req.session.user.role !== "employer") {
    return res.status(401).json({ success: false, message: "Employer authentication required" });
  }

  try {
    const jobs = await Job.find({ user: req.session.user.id })
      .populate("applications.user") // Get applicant details
      .lean();

    const jobsWithPendingApplications = jobs
      .map((job) => {
        job.applications = job.applications.filter(
          (app) => app.status === "pending"
        );
        return job;
      })
      .filter((job) => job.applications.length > 0);

    res.json({
      success: true,
      jobs: jobsWithPendingApplications,
    });
  } catch (err) {
    console.error("Error fetching applications:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// POST: Update Application Status
router.post("/update-application-status", async (req, res) => {
  if (!req.session.user || req.session.user.role !== "employer") {
    return res.status(401).json({ success: false, message: "Employer authentication required" });
  }

  const { jobId, applicantId, status } = req.body;

  if (!jobId || !applicantId || !status) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  if (!["pending", "accepted", "rejected"].includes(status)) {
    return res.status(400).json({ success: false, message: "Invalid status value" });
  }

  try {
    const job = await Job.findById(jobId);

    if (!job || job.user.toString() !== req.session.user.id) {
      return res.status(404).json({ success: false, message: "Job not found or unauthorized." });
    }

    const application = job.applications.find(
      (app) => app.user.toString() === applicantId
    );

    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found." });
    }

    application.status = status;
    await job.save();

    return res.json({ success: true, message: "Status updated." });
  } catch (err) {
    console.error("Error updating application status:", err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

module.exports = router;
