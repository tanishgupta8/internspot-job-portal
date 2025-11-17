// AppliedJobs.jsx
import { useState } from "react";
import Navbar from "./Navbar";

export default function AppliedJobs({ user, appliedJobs }) {
  const [navOpen, setNavOpen] = useState(false);
  const toggleMenu = () => setNavOpen(o => !o);

  return (
    <>
      <Navbar user={user} navOpen={navOpen} toggleMenu={toggleMenu} />

      <h1>My Applied Jobs</h1>

      {appliedJobs && appliedJobs.length > 0 ? (
        <ul>
          {appliedJobs.map((job, idx) => (
            <li key={idx}>
              <h3>
                {job.title} at {job.company} ({job.location})
              </h3>
              <p>
                <strong>Cover Letter:</strong>&nbsp;
                <span
                  dangerouslySetInnerHTML={{ __html: job.coverLetter }}
                />
              </p>
              <p><strong>Status:</strong> {job.status}</p>
              <hr />
            </li>
          ))}
        </ul>
      ) : (
        <p>You haven't applied for any jobs yet.</p>
      )}
    </>
  );
}
