/**
 * EmployeeForm Component
 * Registration form for adding new employees
 * Handles form validation, skills input as comma-separated values,
 * and submits data to the backend API
 */
import { useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function EmployeeForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    skills: '',
    performanceScore: '',
    experience: '',
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  /** Department options for the select dropdown */
  const departments = [
    'Development',
    'Design',
    'Marketing',
    'HR',
    'Finance',
    'Sales',
    'Operations',
    'Data Science',
    'DevOps',
    'QA',
  ];

  /** Update form state on input change */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /** Submit form data to create a new employee */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      // Convert comma-separated skills string to array
      const employeeData = {
        ...formData,
        skills: formData.skills.split(',').map((s) => s.trim()).filter(Boolean),
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience),
      };

      await axios.post(`${API_URL}/api/employees`, employeeData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage({ type: 'success', text: 'Employee stored successfully!' });

      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        department: '',
        skills: '',
        performanceScore: '',
        experience: '',
      });
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to add employee',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Add New Employee</h1>
        <p className="page-subtitle">
          Register a new employee with their details and performance metrics
        </p>
      </div>

      <div className="card" style={{ maxWidth: 640 }}>
        {message.text && (
          <div
            className={`toast ${message.type === 'success' ? 'toast-success' : 'toast-error'}`}
            style={{ position: 'relative', top: 0, right: 0, marginBottom: 20 }}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="emp-name">Employee Name *</label>
            <input
              id="emp-name"
              className="form-input"
              type="text"
              name="name"
              placeholder="e.g. Aman Verma"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="emp-email">Email *</label>
            <input
              id="emp-email"
              className="form-input"
              type="email"
              name="email"
              placeholder="e.g. aman@gmail.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="emp-dept">Department *</label>
            <select
              id="emp-dept"
              className="form-select"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="emp-skills">Skills * (comma-separated)</label>
            <input
              id="emp-skills"
              className="form-input"
              type="text"
              name="skills"
              placeholder="e.g. React, Node.js, MongoDB"
              value={formData.skills}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="emp-score">Performance Score * (0-100)</label>
              <input
                id="emp-score"
                className="form-input"
                type="number"
                name="performanceScore"
                placeholder="e.g. 85"
                min="0"
                max="100"
                value={formData.performanceScore}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="emp-exp">Years of Experience *</label>
              <input
                id="emp-exp"
                className="form-input"
                type="number"
                name="experience"
                placeholder="e.g. 3"
                min="0"
                value={formData.experience}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span> Adding...
              </>
            ) : (
              '➕ Add Employee'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;
