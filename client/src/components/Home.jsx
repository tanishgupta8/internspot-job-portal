import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="hero-section text-center py-5">
      <div className="container py-5">
        <h1 className="display-4 fw-bold mb-4">Welcome to Internspot</h1>
        <p className="lead mb-4">
          Your platform for finding internships and job opportunities
        </p>
        
        {!isAuthenticated ? (
          <div className="d-sm-flex justify-content-center">
            <Link to="/signup" className="btn btn-primary btn-lg me-3">
              Sign Up
            </Link>
            <Link to="/login" className="btn btn-outline-primary btn-lg">
              Login
            </Link>
          </div>
        ) : (
          <div className="d-sm-flex justify-content-center">
            {user.role === 'employer' ? (
              <Link to="/post-job" className="btn btn-primary btn-lg me-3">
                Post a Job
              </Link>
            ) : (
              <Link to="/jobs" className="btn btn-primary btn-lg me-3">
                Browse Jobs
              </Link>
            )}
            <Link to="/jobs" className="btn btn-outline-primary btn-lg">
              View All Jobs
            </Link>
          </div>
        )}
        
        <div className="row mt-5">
          <div className="col-md-4 mb-4">
            <div className="card feature-card">
              <div className="card-body text-center">
                <i className="bi bi-search mb-3"></i>
                <h5 className="card-title">Find Opportunities</h5>
                <p className="card-text">
                  Browse through a wide range of job postings from top companies
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card feature-card">
              <div className="card-body text-center">
                <i className="bi bi-file-earmark-text mb-3"></i>
                <h5 className="card-title">Easy Application</h5>
                <p className="card-text">
                  Apply to multiple positions with just a few clicks
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card feature-card">
              <div className="card-body text-center">
                <i className="bi bi-briefcase mb-3"></i>
                <h5 className="card-title">Track Applications</h5>
                <p className="card-text">
                  Keep track of all your applications and their status
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;