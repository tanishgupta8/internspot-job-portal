import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { employerAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const PostJob = () => {
  const [jobData, setJobData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    requirements: '',
    salary: '',
    technologyStack: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (user?.role !== 'employer') {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          Only employers can post jobs. Please contact support if you need to change your account type.
        </div>
        <button 
          onClick={() => navigate('/')}
          className="btn btn-primary"
        >
          Go to Home
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    setJobData({
      ...jobData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Basic validation
    if (!jobData.title || !jobData.company || !jobData.location || 
        !jobData.description || !jobData.technologyStack) {
      setError('Please fill in all required fields');
      return;
    }
    
    try {
      setLoading(true);
      await employerAPI.postJob(jobData);
      navigate('/manage-applications');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job. Please try again.');
      console.error('Error posting job:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-8 mx-auto">
          <div className="card job-form-container">
            <div className="card-header job-form-header text-white">
              <h2 className="text-center">Post a New Job</h2>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">Job Title *</label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    name="title"
                    value={jobData.title}
                    onChange={handleChange}
                    placeholder="e.g. Frontend Developer Intern"
                    required
                  />
                </div>
                
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="company" className="form-label">Company *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="company"
                      name="company"
                      value={jobData.company}
                      onChange={handleChange}
                      placeholder="Your company name"
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="location" className="form-label">Location *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="location"
                      name="location"
                      value={jobData.location}
                      onChange={handleChange}
                      placeholder="e.g. Mumbai, India"
                      required
                    />
                  </div>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="salary" className="form-label">Salary (optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    id="salary"
                    name="salary"
                    value={jobData.salary}
                    onChange={handleChange}
                    placeholder="e.g. 8,000-12,000 INR/month"
                  />
                </div>
                
                <div className="mb-3">
                  <label htmlFor="description" className="form-label">Job Description *</label>
                  <textarea
                    className="form-control"
                    id="description"
                    name="description"
                    rows="5"
                    value={jobData.description}
                    onChange={handleChange}
                    placeholder="Describe the role, responsibilities, and what you're looking for in a candidate"
                    required
                  ></textarea>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="requirements" className="form-label">Requirements (optional)</label>
                  <textarea
                    className="form-control"
                    id="requirements"
                    name="requirements"
                    rows="3"
                    value={jobData.requirements}
                    onChange={handleChange}
                    placeholder="List the specific skills, experience, or qualifications required"
                  ></textarea>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="technologyStack" className="form-label">Technology Stack *</label>
                  <textarea
                    className="form-control"
                    id="technologyStack"
                    name="technologyStack"
                    rows="2"
                    value={jobData.technologyStack}
                    onChange={handleChange}
                    placeholder="e.g. React, Node.js, MongoDB, Express (comma separated)"
                    required
                  ></textarea>
                  <small className="form-text text-muted">
                    Enter technologies separated by commas
                  </small>
                </div>
                
                <div className="d-grid gap-2">
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Posting...' : 'Post Job'}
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

export default PostJob;