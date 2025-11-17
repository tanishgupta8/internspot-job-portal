// JobDetails.jsx
import { useState } from "react";
import Navbar from "./Navbar";

export default function JobDetails({ user, job }) {
  const [navOpen, setNavOpen] = useState(false);
  const toggleMenu = () => setNavOpen(o => !o);

  return (
    <>
      <Navbar user={user} navOpen={navOpen} toggleMenu={toggleMenu} />

      <main className="hero">
        <h1>{job.title}</h1>
        <p><strong>Company:</strong> {job.company}</p>
        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Salary:</strong> ₹{job.salary}</p>

        <div className="tech-stack-container">
          <p><strong>Technologies:</strong></p>
          <div className="tech-tags-wrapper">
            <span className="tech-tag">{job.technologyStack}</span>
          </div>
        </div>

        <p><strong>Description:</strong> {job.description}</p>

        <a href={`/apply/${job.jobId}`} className="apply-btn">
          Apply for Job
        </a>
      </main>
    </>
  );
}
