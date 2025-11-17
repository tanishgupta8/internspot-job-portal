import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const AppliedJobs = () => {
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { authenticate } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchAppliedJobs();
  }, []);

  const fetchAppliedJobs = async () => {
    try {
      setLoading(true);
      const res = await userAPI.getAppliedJobs();
      setAppliedJobs(res.data.appliedJobs || []);
      setError('');
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login');
        return;
      }
      setError('Failed to fetch your applications. Please try again.');
      console.error('Error fetching applied jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeColor = (status) => {
    switch(status) {
      case 'pending': return 'status-badge-pending';
      case 'accepted': return 'status-badge-accepted';
      case 'rejected': return 'status-badge-rejected';
      default: return 'bg-secondary';
    }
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

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>My Applied Jobs</h1>
        <Link to="/jobs" className="btn btn-primary">
          Browse More Jobs
        </Link>
      </div>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      {appliedJobs.length === 0 ? (
        <div className="card empty-state">
          <div className="card-body py-5">
            <h3 className="text-muted">You haven't applied to any jobs yet</h3>
            <p className="text-muted">Browse available jobs and submit your applications.</p>
            <Link to="/jobs" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      ) : (
        <div className="row">
          {appliedJobs.map((job, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div className="card h-100">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">{job.title}</h5>
                  <span className={`badge ${getStatusBadgeColor(job.status)}`}>
                    {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                  </span>
                </div>
                <div className="card-body">
                  <div className="mb-2">
                    <p className="card-text text-muted mb-1">
                      <strong>Company:</strong> {job.company}
                    </p>
                    <p className="card-text text-muted mb-1">
                      <strong>Location:</strong> {job.location}
                    </p>
                    <p className="card-text text-muted mb-2">
                      <strong>Applied on:</strong> {job.appliedAt ? new Date(job.appliedAt).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                  
                  {job.coverLetter && (
                    <div className="mb-3">
                      <h6>Your Cover Letter:</h6>
                      <p className="card-text small">"{job.coverLetter.substring(0, 150)}
                        {job.coverLetter.length > 150 ? '...' : ''}"
                      </p>
                    </div>
                  )}
                </div>
                <div className="card-footer">
                  <Link to={`/job/${job.jobId}`} className="btn btn-outline-primary btn-sm">
                    View Job Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AppliedJobs;