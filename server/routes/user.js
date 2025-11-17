const express = require("express");
const router = express.Router();
const Job = require("../models/job");
router.get("/applied-jobs", async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ success: false, message: "Authentication required" });
  }

  try {
    const userId = req.session.user.id;
    const jobs = await Job.find({ "applications.user": userId }).lean();

    const appliedJobs = jobs.flatMap((job) =>
      job.applications
        .filter((app) => app.user.toString() === userId)
        .map((app) => ({
          jobId: job._id,
          title: job.title,
          company: job.company,
          location: job.location,
          coverLetter: app.coverLetter,
          status: app.status,
          appliedAt: app.appliedAt,
        }))
    );

    res.json({ 
      success: true, 
      appliedJobs,
      user: req.session.user
    });
  } catch (err) {
    console.error("Error fetching applied jobs:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

module.exports = router;
