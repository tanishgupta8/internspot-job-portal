import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Internspot
        </Link>
        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            {/* Home link - always visible */}
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            
            {isAuthenticated ? (
              // Authenticated user navigation
              <>
                {user.role === 'employer' ? (
                  // Employer navigation
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/post-job">
                        Post Job
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/manage-applications">
                        Manage Applications
                      </Link>
                    </li>
                  </>
                ) : (
                  // Job seeker navigation
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/jobs">
                        Opportunities
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/applied-jobs">
                        Applied Jobs
                      </Link>
                    </li>
                  </>
                )}
                <li className="nav-item">
                  <button className="nav-link btn btn-link" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              // Non-authenticated user navigation
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/jobs">
                    Opportunities
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/signup">
                    Signup
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;