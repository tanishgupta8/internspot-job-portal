import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { employerAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const ManageApplications = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState({});
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    if (user?.role !== 'employer') {
      navigate('/');
      return;
    }
    
    fetchApplications();
  }, [isAuthenticated, user]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await employerAPI.getApplications();
      setJobs(res.data.jobs || []);
      setError('');
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login');
        return;
      }
      setError('Failed to fetch applications. Please try again.');
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (jobId, applicantId, newStatus) => {
    setUpdatingStatus({ ...updatingStatus, [`${jobId}-${applicantId}`]: true });
    
    try {
      await employerAPI.updateApplicationStatus(jobId, applicantId, newStatus);
      
      // Update local state
      setJobs(jobs.map(job => {
        if (job._id === jobId) {
          return {
            ...job,
            applications: job.applications.map(app => 
              app.user._id === applicantId 
                ? { ...app, status: newStatus }
                : app
            )
          };
        }
        return job;
      }));
      
      setError('');
    } catch (err) {
      setError('Failed to update application status. Please try again.');
      console.error('Error updating status:', err);
    } finally {
      setUpdatingStatus({ ...updatingStatus, [`${jobId}-${applicantId}`]: false });
    }
  };

  const getStatusBadgeColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-warning text-dark';
      case 'accepted': return 'bg-success';
      case 'rejected': return 'bg-danger';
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
    <div className="container mt-5 employer-dashboard">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Applications Management</h1>
        <div>
          <Link to="/post-job" className="btn btn-primary me-2">
            Post New Job
          </Link>
          <Link to="/jobs" className="btn btn-outline-primary">
            View All Jobs
          </Link>
        </div>
      </div>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      {jobs.length === 0 ? (
        <div className="card empty-state">
          <div className="card-body py-5">
            <h3 className="text-muted">No applications to manage</h3>
            <p className="text-muted">
              Post jobs to receive applications from candidates.
            </p>
            <Link to="/post-job" className="btn btn-primary">
              Post a Job
            </Link>
          </div>
        </div>
      ) : (
        <div>
          {jobs.map(job => (
            <div className="card mb-4" key={job._id}>
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">{job.title}</h5>
                <span className="badge bg-info">
                  {job.applications.length} Application{job.applications.length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="card-body">
                {job.applications.length === 0 ? (
                  <p className="text-muted">No applications yet for this position.</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Cover Letter</th>
                          <th>Applied On</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {job.applications.map(app => (
                          <tr key={app._id}>
                            <td>{app.user.username}</td>
                            <td>{app.user.email}</td>
                            <td>
                              {app.coverLetter ? (
                                <div title={app.coverLetter}>
                                  {app.coverLetter.substring(0, 50)}...
                                </div>
                              ) : (
                                <span className="text-muted">No cover letter</span>
                              )}
                            </td>
                            <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                            <td>
                              <span className={`badge ${getStatusBadgeColor(app.status)}`}>
                                {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                              </span>
                            </td>
                            <td className="application-actions">
                              {app.status === 'pending' && (
                                <div>
                                  <button
                                    className="btn btn-success me-1"
                                    onClick={() => handleStatusUpdate(job._id, app.user._id, 'accepted')}
                                    disabled={updatingStatus[`${job._id}-${app.user._id}`]}
                                  >
                                    {updatingStatus[`${job._id}-${app.user._id}`] ? 
                                      <span className="spinner-border spinner-border-sm" role="status"></span> : 
                                      'Accept'}
                                  </button>
                                  <button
                                    className="btn btn-outline-secondary"
                                    onClick={() => handleStatusUpdate(job._id, app.user._id, 'rejected')}
                                    disabled={updatingStatus[`${job._id}-${app.user._id}`]}
                                  >
                                    {updatingStatus[`${job._id}-${app.user._id}`] ? 
                                      <span className="spinner-border spinner-border-sm" role="status"></span> : 
                                      'Reject'}
                                  </button>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageApplications;