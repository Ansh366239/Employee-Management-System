/**
 * App Component - Main Application Entry Point
 * Sets up React Router with protected routes and navigation
 * Redirects unauthenticated users to login page
 */
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import AIRecommendations from './components/AIRecommendations';
import './App.css';

/** Protected Route wrapper - redirects to login if no token */
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
}

/** Dashboard - landing page after login */
function Dashboard() {
  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome to the AI-Based Employee Performance Analytics System</p>
      </div>
      <div className="stats-row">
        <div className="stat-card" style={{cursor:'pointer'}} onClick={() => window.location.href='/add'}>
          <div className="stat-value">➕</div>
          <div className="stat-label">Add Employee</div>
        </div>
        <div className="stat-card" style={{cursor:'pointer'}} onClick={() => window.location.href='/employees'}>
          <div className="stat-value">👥</div>
          <div className="stat-label">View Employees</div>
        </div>
        <div className="stat-card" style={{cursor:'pointer'}} onClick={() => window.location.href='/ai'}>
          <div className="stat-value">🤖</div>
          <div className="stat-label">AI Insights</div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* Protected Routes */}
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/add" element={<ProtectedRoute><EmployeeForm /></ProtectedRoute>} />
        <Route path="/employees" element={<ProtectedRoute><EmployeeList /></ProtectedRoute>} />
        <Route path="/ai" element={<ProtectedRoute><AIRecommendations /></ProtectedRoute>} />
        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
