/**
 * EmployeeList Component
 * Displays employees in card grid with search, filter, edit, delete
 */
import { useState, useEffect } from 'react';
import axios from 'axios';
import SearchFilter from './SearchFilter';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editScore, setEditScore] = useState('');
  const [filters, setFilters] = useState({ name: '', department: '', skill: '' });
  const [stats, setStats] = useState({ total: 0, avgScore: 0, topDept: '' });

  const departments = ['Development','Design','Marketing','HR','Finance','Sales','Operations','Data Science','DevOps','QA'];

  useEffect(() => { fetchEmployees(); }, [filters]);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const params = {};
      if (filters.department) params.department = filters.department;
      if (filters.skill) params.skill = filters.skill;
      if (filters.name) params.name = filters.name;
      const hasFilters = Object.values(params).some(Boolean);
      const url = hasFilters ? `${API_URL}/api/employees/search` : `${API_URL}/api/employees`;
      const res = await axios.get(url, { headers: { Authorization: `Bearer ${token}` }, params: hasFilters ? params : {} });
      const data = res.data.data;
      setEmployees(data);
      if (data.length > 0) {
        const avgScore = Math.round(data.reduce((s, e) => s + e.performanceScore, 0) / data.length);
        const dc = {}; data.forEach(e => { dc[e.department] = (dc[e.department]||0)+1; });
        const topDept = Object.entries(dc).sort((a,b) => b[1]-a[1])[0]?.[0] || '';
        setStats({ total: data.length, avgScore, topDept });
      }
    } catch (err) { setError(err.response?.data?.message || 'Failed to fetch employees'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/api/employees/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchEmployees();
    } catch (err) { alert(err.response?.data?.message || 'Failed to delete'); }
  };

  const handleUpdateScore = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`${API_URL}/api/employees/${id}`, { performanceScore: Number(editScore) }, { headers: { Authorization: `Bearer ${token}` } });
      setEditingId(null); setEditScore(''); fetchEmployees();
    } catch (err) { alert(err.response?.data?.message || 'Failed to update'); }
  };

  const getScoreClass = (s) => s >= 75 ? 'high' : s >= 50 ? 'medium' : 'low';

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Employee Directory</h1>
        <p className="page-subtitle">View, search, and manage all employees</p>
      </div>
      <div className="stats-row">
        <div className="stat-card"><div className="stat-value">{stats.total}</div><div className="stat-label">Total Employees</div></div>
        <div className="stat-card"><div className="stat-value">{stats.avgScore}</div><div className="stat-label">Avg. Score</div></div>
        <div className="stat-card"><div className="stat-value">{stats.topDept || '—'}</div><div className="stat-label">Largest Dept</div></div>
      </div>
      <SearchFilter filters={filters} setFilters={setFilters} departments={departments} />
      {error && <div className="toast toast-error" style={{position:'relative',top:0,right:0,marginBottom:20}}>{error}</div>}
      {loading && <div className="loading-container"><span className="spinner"></span> Loading...</div>}
      {!loading && employees.length === 0 && <div className="empty-state"><div className="empty-state-icon">👥</div><div className="empty-state-text">No employees found</div></div>}
      {!loading && employees.length > 0 && (
        <div className="employee-grid">
          {employees.map((emp, i) => (
            <div className="employee-card" key={emp._id} style={{animationDelay:`${i*0.05}s`}}>
              <div className="employee-card-header">
                <div><div className="employee-name">{emp.name}</div><div className="employee-email">{emp.email}</div></div>
                <span className="employee-dept">{emp.department}</span>
              </div>
              <div className="employee-score">
                <div className="score-bar"><div className={`score-fill ${getScoreClass(emp.performanceScore)}`} style={{width:`${emp.performanceScore}%`}}></div></div>
                <span className={`score-value ${getScoreClass(emp.performanceScore)}`}>{emp.performanceScore}</span>
              </div>
              <div className="employee-skills">{emp.skills.map((s,j) => <span className="skill-tag" key={j}>{s}</span>)}</div>
              <div className="employee-exp">📅 {emp.experience} {emp.experience===1?'year':'years'} experience</div>
              <div className="employee-actions">
                {editingId === emp._id ? (<>
                  <input className="form-input" type="number" min="0" max="100" value={editScore} onChange={e=>setEditScore(e.target.value)} style={{flex:1}} />
                  <button className="btn btn-success btn-sm" onClick={()=>handleUpdateScore(emp._id)}>Save</button>
                  <button className="btn btn-secondary btn-sm" onClick={()=>setEditingId(null)}>Cancel</button>
                </>) : (<>
                  <button className="btn btn-outline btn-sm" onClick={()=>{setEditingId(emp._id);setEditScore(emp.performanceScore);}}>✏️ Edit Score</button>
                  <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(emp._id)}>🗑️ Delete</button>
                </>)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmployeeList;
