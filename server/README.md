# Internspot - Job Portal (MERN)

A MERN stack job portal application for finding internships and job opportunities.

## Tech Stack

- MongoDB with Compass for database management
- Express.js for the backend API
- React for the frontend
- Node.js for the server runtime

## Project Structure

```
Internspot-Job-Portal/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts
│   │   └── services/       # API services
│   └── package.json
├── models/                 # Mongoose schemas
├── routes/                 # Express routes
├── .env                    # Environment variables
├── package.json            # Backend dependencies and scripts
└── server.js               # Express server
```

## Setup Instructions

### 1. Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (for cloud database)
- MongoDB Compass (for database management)

### 2. Database Setup with MongoDB Atlas and Compass
1. Create Atlas cluster and user
2. Whitelist your IP (Network Access)
3. Copy connection string (Drivers -> Node.js)
4. Connect with Compass using the same connection string

### 3. Environment Configuration
Create `.env` in project root:
```
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/internspot
PORT=2000
SESSION_SECRET=your-super-secret-key-should-be-changed-in-production
NODE_ENV=development
```

### 4. Install Dependencies and Run
```
npm install
cd client && npm install && cd ..
```

Development (runs backend and frontend together):
```
npm run dev
```

Production:
```
npm run build
npm start
```

Frontend: http://localhost:3000
Backend:  http://localhost:2000

## API Endpoints
- Auth: POST /api/auth/login, POST /api/auth/signup, GET /api/auth/check, POST /api/auth/logout
- Jobs: GET /api/jobs/jobs, GET /api/jobs/job/:id, POST /api/jobs/submit-application
- Employer: POST /api/employer/post-job, GET /api/employer/manage-applications, POST /api/employer/update-application-status
- User: GET /api/user/applied-jobs

## Notes
- This repo migrated from SSR (Handlebars) to MERN with React frontend
- Sessions used for auth (cookie-based). For production, enable HTTPS and set secure cookies
- Replace MONGO_URI credentials before running
