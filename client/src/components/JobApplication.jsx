import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const JobApplication = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    if (user?.role === 'employer') {
      setError('Employers cannot apply for jobs.');
      setLoading(false);
      return;
    }
    
    fetchJobDetails();
  }, [id, isAuthenticated, user]);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!coverLetter.trim()) {
      setError('Please write a cover letter.');
      return;
    }
    
    try {
      setSubmitting(true);
      await jobsAPI.applyForJob(id, coverLetter);
      setSuccess(true);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application. Please try again.');
      setSuccess(false);
      console.error('Error applying for job:', err);
    } finally {
      setSubmitting(false);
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

  if (error || !job) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error || 'Job not found.'}</div>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/jobs')}
        >
          Back to Jobs
        </button>
      </div>
    );
  }

  if (success) {
    return (
      <div className="container mt-5">
        <div className="card">
          <div className="card-header bg-success text-white">
            <h2>Application Submitted!</h2>
          </div>
          <div className="card-body">
            <p>Your application has been successfully submitted for the position of <strong>{job.title}</strong> at {job.company}.</p>
            <p>We'll notify you when your application status changes.</p>
            <div className="mt-3">
              <button 
                onClick={() => navigate('/jobs')}
                className="btn btn-primary me-2"
              >
                Back to Jobs
              </button>
              <button 
                onClick={() => navigate('/applied-jobs')}
                className="btn btn-outline-primary"
              >
                View My Applications
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-8 mx-auto">
          <div className="card application-card">
            <div className="card-header auth-header text-white">
              <h2>Apply for: {job.title}</h2>
              <h5>{job.company}</h5>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <h4>Company Information</h4>
                  <table className="table application-table">
                    <tbody>
                      <tr>
                        <th>Position:</th>
                        <td>{job.title}</td>
                      </tr>
                      <tr>
                        <th>Company:</th>
                        <td>{job.company}</td>
                      </tr>
                      <tr>
                        <th>Location:</th>
                        <td>{job.location}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <div className="mb-4">
                  <h4>Your Information</h4>
                  <table className="table application-table">
                    <tbody>
                      <tr>
                        <th>Name:</th>
                        <td>{user.username}</td>
                      </tr>
                      <tr>
                        <th>Email:</th>
                        <td>{user.email}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="coverLetter" className="form-label">
                    Cover Letter <span className="text-danger">*</span>
                  </label>
                  <textarea
                    className="form-control"
                    id="coverLetter"
                    rows="6"
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    placeholder="Tell us why you're a good fit for this position..."
                    required
                  ></textarea>
                </div>
                
                <div className="d-flex justify-content-between">
                  <button 
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate(-1)}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobApplication;