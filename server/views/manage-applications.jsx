import React from "react";

export default function ManageApplications({ user, jobs, onStatusUpdate }) {
  if (!user) return <p>You must be logged in</p>;
  if (user.role !== "employer") return <p>No permission</p>;

  return (
    <section className="applications-list">
      <h1>Manage Applications</h1>

      {jobs.length === 0 && <p>No applications found</p>}

      {jobs.map(job => (
        <div key={job._id} className="job">
          <h2>{job.title} - {job.company}</h2>
          <p>{job.location}</p>

          <ul>
            {job.applications.map(app => (
              <li key={app._id}>
                <p><strong>Applicant:</strong> {app.user.username}</p>
                <p><strong>Email:</strong> {app.user.email}</p>
                <p><strong>Cover Letter:</strong> {app.coverLetter}</p>
                <p><strong>Status:</strong> {app.status}</p>

                <form onSubmit={e => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  onStatusUpdate({
                    jobId: job._id,
                    applicantId: app.user._id,
                    status: formData.get("status")
                  });
                }}>
                  <select name="status" defaultValue={app.status}>
                    <option value="pending">Pending</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>

                  <button type="submit">Update Status</button>
                </form>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
