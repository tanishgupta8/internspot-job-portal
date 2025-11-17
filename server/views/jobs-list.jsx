// JobsList.jsx
import { useState } from "react";
import Navbar from "./Navbar";

export default function JobsList({
  user,
  jobs,
  search,
  location,
  company,
  tech,
  sort,
  onSearch
}) {
  const [navOpen, setNavOpen] = useState(false);
  const toggleMenu = () => setNavOpen(o => !o);

  const [form, setForm] = useState({
    search: search || "",
    location: location || "",
    company: company || "",
    tech: tech || "",
    sort: sort || ""
  });

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    onSearch(form);
  };

  return (
    <>
      <Navbar user={user} navOpen={navOpen} toggleMenu={toggleMenu} />

      <h1 style={{ textAlign: "center" }}>Available Job Listings</h1>

      <div className="search-filter-form">
        <form onSubmit={submit}>
          <input
            name="search"
            placeholder="Search job title"
            value={form.search}
            onChange={change}
          />
          <input
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={change}
          />
          <input
            name="company"
            placeholder="Company"
            value={form.company}
            onChange={change}
          />
          <input
            name="tech"
            placeholder="Tech Stack (e.g., Java)"
            value={form.tech}
            onChange={change}
          />

          <select name="sort" value={form.sort} onChange={change}>
            <option value="">Sort by</option>
            <option value="salary_asc">Salary: Low to High</option>
            <option value="salary_desc">Salary: High to Low</option>
          </select>

          <button type="submit">Search</button>
        </form>
      </div>

      {(!jobs || jobs.length === 0) && (
        <p className="no-results">No jobs found matching your criteria.</p>
      )}

      <div className="job-list">
        {jobs &&
          jobs.map(j => (
            <div key={j._id} className="job-card">
              <h3>{j.title}</h3>
              <p><strong>Company:</strong> {j.company}</p>
              <p><strong>Location:</strong> {j.location}</p>
              <p><strong>Description:</strong> {j.description}</p>

              <p><strong>Tech Stack:</strong>{" "}
                {j.technologyStack &&
                  j.technologyStack.map((t, idx) => (
                    <a
                      key={idx}
                      href={`/jobs?tech=${t}`}
                      className="tech-tag"
                    >
                      {t}
                    </a>
                  ))}
              </p>

              <div className="button-container">
                <a href={`/apply/${j._id}`} className="apply-btn">Apply Now</a>
                <a href={`/job/${j._id}`} className="view-details-btn">View Details</a>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}
