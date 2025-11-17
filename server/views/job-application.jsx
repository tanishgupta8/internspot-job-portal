// JobApplication.jsx
import { useState } from "react";
import Navbar from "./Navbar";

export default function JobApplication({ user, jobId, onSubmit }) {
  const [navOpen, setNavOpen] = useState(false);
  const toggleMenu = () => setNavOpen(o => !o);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [coverLetter, setCoverLetter] = useState("");

  const submitForm = e => {
    e.preventDefault();
    onSubmit({ jobId, fullName, email, coverLetter });
  };

  return (
    <>
      <Navbar user={user} navOpen={navOpen} toggleMenu={toggleMenu} />

      <div>
        <h1>Apply for Job</h1>

        <form onSubmit={submitForm} className="post-job-form">
          <input type="hidden" value={jobId} />

          <label htmlFor="fullName">Full Name:</label>
          <input
            id="fullName"
            required
            value={fullName}
            onChange={e => setFullName(e.target.value)}
          />

          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label htmlFor="coverLetter">Cover Letter:</label>
          <textarea
            id="coverLetter"
            required
            value={coverLetter}
            onChange={e => setCoverLetter(e.target.value)}
          />

          <button type="submit">Submit Application</button>
        </form>
      </div>
    </>
  );
}
