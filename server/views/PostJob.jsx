import React, { useState } from "react";
import Navbar from "../components/Navbar";
import "../css/styles.css";
import "../css/post-job.css";

export default function PostJob() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
    technologyStack: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/post-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) alert("Job posted successfully");
      else alert("Error posting job");
    } catch (err) {
      console.error("Error:", err);
      alert("Server error");
    }
  };

  return (
    <>
      <Navbar />

      <section className="hero">
        <h1>Post a New Job</h1>
      </section>

      <section className="categories">
        <form onSubmit={handleSubmit} className="post-job-form">
          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={form.title}
            onChange={handleChange}
            required
          />
          <br />
          <br />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={form.company}
            onChange={handleChange}
            required
          />
          <br />
          <br />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            required
          />
          <br />
          <br />

          <input
            type="number"
            name="salary"
            placeholder="Salary (₹)"
            value={form.salary}
            onChange={handleChange}
            required
          />
          <br />
          <br />

          <textarea
            name="description"
            placeholder="Job Description"
            value={form.description}
            onChange={handleChange}
            required
          />
          <br />
          <br />

          <input
            type="text"
            name="technologyStack"
            placeholder="Technology Stack (comma-separated)"
            value={form.technologyStack}
            onChange={handleChange}
          />
          <br />
          <br />

          <button type="submit">Post Job</button>
        </form>
      </section>
    </>
  );
}
