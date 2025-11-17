// Home.jsx
import { useState } from "react";
import Navbar from "./Navbar";

export default function Home({ user }) {
  const [navOpen, setNavOpen] = useState(false);
  const toggleMenu = () => setNavOpen(o => !o);

  return (
    <>
      <Navbar user={user} navOpen={navOpen} toggleMenu={toggleMenu} />

      <section className="hero">
        <h1>Welcome to InternSpot</h1>
        <p>Your gateway to a better career. Search, apply, or post jobs with ease.</p>
        <a href="/login">Get Started</a>
      </section>

      <section className="role-options">
        <div className="card">
          <h3>I'm a Job Seeker</h3>
          <p>Browse and apply to the latest job openings.</p>
          <a href="/jobs">Start Searching</a>
        </div>
        <div className="card">
          <h3>I'm an Employer</h3>
          <p>Post job listings and find top talent easily.</p>
          <a href="/post-job">Post a Job</a>
        </div>
      </section>

      <section className="trending-section">
        <h2>Trending Jobs</h2>
        <div className="card-slider">
          <div className="card-track">
            <div className="job-card">
              <h3>Frontend Developer</h3>
              <p>Company: TechNova</p>
              <p>Location: Remote</p>
            </div>
            <div className="job-card">
              <h3>Java Backend Engineer</h3>
              <p>Company: CodeWave</p>
              <p>Location: Bangalore</p>
            </div>
            <div className="job-card">
              <h3>UI/UX Designer</h3>
              <p>Company: DesignHut</p>
              <p>Location: Mumbai</p>
            </div>
            <div className="job-card">
              <h3>Data Scientist</h3>
              <p>Company: AI Labs</p>
              <p>Location: Hyderabad</p>
            </div>
            <div className="job-card">
              <h3>Frontend Developer</h3>
              <p>Company: TechNova</p>
              <p>Location: Remote</p>
            </div>
            <div className="job-card">
              <h3>Java Backend Engineer</h3>
              <p>Company: CodeWave</p>
              <p>Location: Bangalore</p>
            </div>
          </div>
        </div>
      </section>

      <section className="categories">
        <h2>Explore Job Categories</h2>
        <div className="category-cards">
          <div className="cat-card">IT & Software</div>
          <div className="cat-card">Business & Finance</div>
          <div className="cat-card">Healthcare</div>
          <div className="cat-card">Design</div>
          <div className="cat-card">Legal</div>
        </div>
      </section>

      <section className="testimonials">
        <h2>What Our Users Say</h2>
        <blockquote>"This platform helped me land my dream job in just 2 weeks!" – Riya, Developer</blockquote>
        <blockquote>"We found amazing talent for our startup – super easy!" – Nikhil, Startup Founder</blockquote>
      </section>

      <footer>
        <p>© 2025 InternSpot. All rights reserved.</p>
      </footer>
    </>
  );
}
