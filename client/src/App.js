import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import './App.css';

// Components to be created
import Header from './components/Header';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import JobList from './components/JobList';
import JobDetails from './components/JobDetails';
import JobApplication from './components/JobApplication';
import AppliedJobs from './components/AppliedJobs';
import PostJob from './components/PostJob';
import ManageApplications from './components/ManageApplications';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Header />
          <main className="container mt-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/jobs" element={<JobList />} />
              <Route path="/job/:id" element={<JobDetails />} />
              <Route path="/apply/:id" element={<JobApplication />} />
              <Route path="/applied-jobs" element={<AppliedJobs />} />
              <Route path="/post-job" element={<PostJob />} />
              <Route path="/manage-applications" element={<ManageApplications />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
