const express = require("express");
const router = express.Router();
const Job = require("../models/job");

router.get("/jobs", async (req, res) => {
  try {
    const { search, location, tech, company, sort } = req.query;

    const filter = {};

    // Filter by job title (search)
    if (search) {
      filter.title = { $regex: new RegExp(search, "i") };
    }

    // Filter by location
    if (location) {
      filter.location = { $regex: new RegExp(location, "i") };
    }

    // Filter by company
    if (company) {
      filter.company = { $regex: new RegExp(company, "i") };
    }

    // Filter by technology stack
    if (tech) {
      filter.technologyStack = { $in: [new RegExp(tech, "i")] };
    }

    // Sorting logic
    let sortOption = { postedAt: -1 }; // default
    if (sort === "salary_asc") {
      sortOption = { salary: 1 };
    } else if (sort === "salary_desc") {
      sortOption = { salary: -1 };
    }

    const jobs = await Job.find(filter).sort(sortOption);

    const processedJobs = jobs.map((job) => ({
      ...job.toObject(),
      techStackString: job.technologyStack?.join(", ") || "N/A",
    }));

    res.json({
      success: true,
      jobs: processedJobs,
      filters: { search, location, company, tech, sort },
    });
  } catch (error) {
    console.error("Error loading jobs:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

router.get("/job/:jobId", async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ success: false, message: "Job not found." });

    res.json({
      success: true,
      job: {
        jobId: job._id,
        title: job.title,
        company: job.company,
        location: job.location,
        description: job.description,
        requirements: job.requirements,
        salary: job.salary,
        technologyStack: job.technologyStack,
        postedAt: job.postedAt,
      }
    });
  } catch (error) {
    console.error("Error fetching job details:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

router.get("/apply/:jobId", (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ success: false, message: "Authentication required" });
  }
  res.json({ 
    success: true, 
    jobId: req.params.jobId
  });
});

router.post("/submit-application", async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;

    if (!req.session.user) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ success: false, message: "Job not found." });

    // Check if user already applied
    const alreadyApplied = job.applications.some(
      app => app.user.toString() === req.session.user.id
    );

    if (alreadyApplied) {
      return res.status(400).json({ success: false, message: "You have already applied to this job" });
    }

    job.applications.push({
      user: req.session.user.id,
      coverLetter: coverLetter,
      status: "pending",
      appliedAt: new Date(),
    });

    await job.save();
    res.json({ success: true, message: "Application submitted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error submitting application: " + err.message });
  }
});

module.exports = router;
