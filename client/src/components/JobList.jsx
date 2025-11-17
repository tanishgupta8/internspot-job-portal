import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobsAPI } from '../services/api';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    company: '',
    tech: '',
    sort: ''
  });

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await jobsAPI.getJobs(filters);
      setJobs(res.data.jobs || []);
      setError('');
    } catch (err) {
      setError('Failed to fetch jobs. Please try again.');
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      location: '',
      company: '',
      tech: '',
      sort: ''
    });
  };

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Available Jobs</h1>
      
      {/* Filters */}
      <div className="filter-form">
        <div className="card">
          <div className="card-header">
            <h5>Filter Jobs</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleFilterSubmit}>
              <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by job title"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Location"
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Company"
                  name="company"
                  value={filters.company}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Technology"
                  name="tech"
                  value={filters.tech}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  name="sort"
                  value={filters.sort}
                  onChange={handleFilterChange}
                >
                  <option value="">Sort by</option>
                  <option value="salary_asc">Salary: Low to High</option>
                  <option value="salary_desc">Salary: High to Low</option>
                </select>
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-primary me-2">Apply Filters</button>
                <button type="button" className="btn btn-outline-secondary" onClick={clearFilters}>Clear Filters</button>
              </div>
            </div>
          </form>
          </div>
        </div>
      </div>

      {/* Jobs List */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : jobs.length === 0 ? (
        <div className="alert alert-info">No jobs found matching your criteria.</div>
      ) : (
        <div className="row">
          {jobs.map((job) => (
            <div className="col-md-6 mb-4" key={job._id}>
              <div className="card h-100 job-card">
                <div className="card-body">
                  <h5 className="card-title job-title">{job.title}</h5>
                  <p className="card-text company-name">{job.company} • {job.location}</p>
                  <p className="card-text">
                    {job.description.substring(0, 150)}...
                  </p>
                  <div className="mb-2">
                    {job.technologyStack.length > 0 && (
                      <div className="tech-stack-badges">
                        {job.technologyStack.map((tech, index) => (
                          <span key={index} className="badge bg-secondary me-1">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {job.salary && (
                    <p className="card-text"><strong>Salary:</strong> {job.salary}</p>
                  )}
                  <div className="card-footer">
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        Posted: {new Date(job.postedAt).toDateString()}
                      </small>
                      <Link to={`/job/${job._id}`} className="btn btn-primary">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JobList;