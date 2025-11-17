import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { jobsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [applied, setApplied] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      const res = await jobsAPI.getJobById(id);
      setJob(res.data.job);
      setError('');
    } catch (err) {
      setError('Failed to load job details. Please try again.');
      console.error('Error fetching job details:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    if (user.role === 'employer') {
      setError('Employers cannot apply for jobs.');
      return;
    }
    
    navigate(`/apply/${id}`);
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error || 'Job not found.'}</div>
        <Link to="/jobs" className="btn btn-primary">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card job-details-container">
        <div className="card-header job-details-header text-white">
          <h2>{job.title}</h2>
          <h5>{job.company}</h5>
        </div>
        <div className="card-body">
          <div className="mb-4">
            <h5 className="text-muted">{job.location}</h5>
            {job.salary && <h5 className="text-success">{job.salary}</h5>}
          </div>
          
          <div className="mb-4">
            <h4>Description</h4>
            <p>{job.description}</p>
          </div>
          
          {job.requirements && (
            <div className="mb-4">
              <h4>Requirements</h4>
              <p>{job.requirements}</p>
            </div>
          )}
          
          <div className="mb-4">
            <h4>Technology Stack</h4>
            <div>
              {job.technologyStack.map((tech, index) => (
                <span key={index} className="badge bg-secondary me-2">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          <div className="mb-4">
            <small className="text-muted">
              Posted on: {new Date(job.postedAt).toLocaleDateString()}
            </small>
          </div>
          
          {error && <div className="alert alert-danger">{error}</div>}
          
          <div className="d-flex justify-content-between">
            <Link to="/jobs" className="btn btn-outline-secondary">
              Back to Jobs
            </Link>
            
            {isAuthenticated && user.role !== 'employer' && (
              <button 
                className="btn btn-primary"
                onClick={handleApplyClick}
                disabled={applied}
              >
                {applied ? 'Applied ✓' : 'Apply Now'}
              </button>
            )}
            
            {!isAuthenticated && (
              <button 
                className="btn btn-primary"
                onClick={handleApplyClick}
              >
                Apply Now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;