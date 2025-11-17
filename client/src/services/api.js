import axios from 'axios';

const API_URL = 'http://localhost:2000/api';

// Set up axios defaults
axios.defaults.withCredentials = true;

// Auth APIs
export const authAPI = {
  // Check authentication status
  checkAuth: () => axios.get(`${API_URL}/auth/check`),
  
  // Return a promise that resolves with authentication status
  checkAuthStatus: async () => {
    try {
      const res = await authAPI.checkAuth();
      return res.data.isAuthenticated;
    } catch (err) {
      return { isAuthenticated: false };
    }
  },
  
  // Login with error handling
  login: async (credentials) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, credentials);
      
      // Check if the response indicates success or failure
      if (res.data && res.data.success) {
        return { success: true, user: res.data.user };
      } else {
        // The API returned success: false
        return { success: false, message: res.data?.message || 'Login failed' };
      }
    } catch (err) {
      // Network error or status code >= 400
      if (err.response) {
        // The server responded with an error status
        return { success: false, message: err.response.data?.message || 'Login failed' };
      } else {
        // Network error or request was never sent
        return { success: false, message: 'Network error. Please check your connection.' };
      }
    }
  },
  
  // Logout with proper cleanup
  logout: async () => {
    try {
      await axios.post(`${API_URL}/auth/logout`);
      return { success: true };
    } catch (err) {
      return { success: false, message: 'Logout failed' };
    }
  },
  
  // Signup with error handling
  signup: async (userData) => {
    try {
      const res = await axios.post(`${API_URL}/auth/signup`, userData);
      return { success: true, user: res.data.user };
    } catch (err) {
      const message = err.response?.data?.message || 'Signup failed';
      console.error('Signup error:', message);
      return { success: false, message };
    }
  }
};

// Jobs APIs
export const jobsAPI = {
  // Get all jobs with filters
  getJobs: (filters = {}) => axios.get(`${API_URL}/jobs/jobs`, { params: filters }),
  
  // Get job details by ID
  getJobById: (jobId) => axios.get(`${API_URL}/jobs/job/${jobId}`),
  
  // Apply for a job
  applyForJob: (jobId, coverLetter) => 
    axios.post(`${API_URL}/jobs/submit-application`, { jobId, coverLetter })
};

// Employer APIs
export const employerAPI = {
  // Check employer authentication
  checkAuth: () => axios.get(`${API_URL}/employer/check-auth`),
  
  // Post a new job
  postJob: (jobData) => axios.post(`${API_URL}/employer/post-job`, jobData),
  
  // Get applications for employer's jobs
  getApplications: () => axios.get(`${API_URL}/employer/manage-applications`),
  
  // Update application status
  updateApplicationStatus: (jobId, applicantId, status) =>
    axios.post(`${API_URL}/employer/update-application-status`, { jobId, applicantId, status })
};

// User APIs
export const userAPI = {
  // Get jobs applied by user
  getAppliedJobs: () => axios.get(`${API_URL}/user/applied-jobs`)
};

// Add a response interceptor to handle errors globally
axios.interceptors.response.use(
  response => response,
  error => {
    // Handle session expired
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);
