# AI-Based Employee Performance Analytics & Recommendation System

A full-stack MERN application that analyzes employee performance data and provides AI-powered recommendations using the OpenRouter API.

## Features

- **Employee Management**: Add, view, update, and delete employee records
- **Search & Filter**: Filter employees by department, skills, or name
- **AI-Powered Analytics**:
  - Promotion & Training Recommendations
  - Employee Performance Rankings
  - Individual AI Feedback Generation
- **Authentication**: JWT-based login/signup with bcrypt password hashing
- **Responsive Design**: Works on desktop, tablet, and mobile

## Tech Stack

- **Frontend**: React.js (Vite), React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas (Mongoose ODM)
- **AI**: OpenRouter API (LLaMA 3.1)
- **Auth**: JWT + bcrypt

## Project Structure

```
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── employeeController.js
│   │   ├── aiController.js
│   │   └── authController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Employee.js
│   │   └── User.js
│   ├── routes/
│   │   ├── employeeRoutes.js
│   │   ├── aiRoutes.js
│   │   └── authRoutes.js
│   ├── server.js
│   └── .env
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Login.jsx
│       │   ├── Signup.jsx
│       │   ├── EmployeeForm.jsx
│       │   ├── EmployeeList.jsx
│       │   ├── SearchFilter.jsx
│       │   └── AIRecommendations.jsx
│       ├── App.jsx
│       └── main.jsx
└── README.md
```

## API Endpoints

### Auth (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register new user |
| POST | /api/auth/login | Login & get JWT token |

### Employees (Protected - requires JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/employees | Add employee |
| GET | /api/employees | Get all employees |
| GET | /api/employees/search | Search/filter employees |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee |

### AI (Protected - requires JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/ai/recommend | Get AI recommendations |
| POST | /api/ai/rank | Get employee rankings |
| POST | /api/ai/feedback | Get individual feedback |

## Setup & Run

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

### Backend (.env)
```
PORT=8000
MONGO_URI=your_mongodb_uri
OPENROUTER_API_KEY=your_openrouter_key
JWT_SECRET=your_jwt_secret
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000
```

## Deployment (Render)

- **Backend**: Web Service → Build: `npm install`, Start: `node server.js`
- **Frontend**: Static Site → Build: `npm install && npm run build`, Publish: `dist`

## Author
Ansh Tandon
