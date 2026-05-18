/**
 * AIRecommendations Component
 * Displays AI-powered employee analytics: recommendations, rankings, and feedback
 */
import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function AIRecommendations() {
  const [employees, setEmployees] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('recommend');
  const [feedbackEmpId, setFeedbackEmpId] = useState('');

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${API_URL}/api/employees`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEmployees(res.data.data);
      } catch (err) { console.error(err); }
    };
    fetchEmployees();
  }, []);

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleRecommend = async () => {
    setLoading(true); setResult('');
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(`${API_URL}/api/ai/recommend`,
        { employeeIds: selectedIds.length > 0 ? selectedIds : undefined },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResult(res.data.data.recommendations);
    } catch (err) { setResult('Error: ' + (err.response?.data?.message || err.message)); }
    finally { setLoading(false); }
  };

  const handleRank = async () => {
    setLoading(true); setResult('');
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(`${API_URL}/api/ai/rank`, {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResult(res.data.data.rankings);
    } catch (err) { setResult('Error: ' + (err.response?.data?.message || err.message)); }
    finally { setLoading(false); }
  };

  const handleFeedback = async () => {
    if (!feedbackEmpId) { alert('Please select an employee'); return; }
    setLoading(true); setResult('');
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(`${API_URL}/api/ai/feedback`,
        { employeeId: feedbackEmpId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResult(res.data.data.feedback);
    } catch (err) { setResult('Error: ' + (err.response?.data?.message || err.message)); }
    finally { setLoading(false); }
  };

  const tabs = [
    { id: 'recommend', label: '🎯 Recommendations', action: handleRecommend },
    { id: 'rank', label: '🏆 Rankings', action: handleRank },
    { id: 'feedback', label: '💬 Feedback', action: handleFeedback },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">AI-Powered Insights</h1>
        <p className="page-subtitle">Get intelligent recommendations, rankings, and feedback using AI</p>
      </div>

      {/* Tab Navigation */}
      <div className="ai-controls">
        {tabs.map(tab => (
          <button key={tab.id}
            className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => { setActiveTab(tab.id); setResult(''); }}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Recommend Tab - Select Employees */}
      {activeTab === 'recommend' && (
        <div className="ai-section">
          <div className="card" style={{marginBottom: 20}}>
            <h3 style={{marginBottom: 12, color: 'var(--text-primary)'}}>Select Employees (optional - leave empty for all)</h3>
            <div style={{display:'flex', flexWrap:'wrap', gap: 8}}>
              {employees.map(emp => (
                <button key={emp._id}
                  className={`btn btn-sm ${selectedIds.includes(emp._id) ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => toggleSelect(emp._id)}>
                  {emp.name} ({emp.performanceScore})
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-primary" onClick={handleRecommend} disabled={loading}>
            {loading ? <><span className="spinner"></span> Analyzing...</> : '🚀 Get Recommendations'}
          </button>
        </div>
      )}

      {/* Rank Tab */}
      {activeTab === 'rank' && (
        <div className="ai-section">
          <button className="btn btn-primary" onClick={handleRank} disabled={loading}>
            {loading ? <><span className="spinner"></span> Ranking...</> : '🏆 Generate Rankings'}
          </button>
        </div>
      )}

      {/* Feedback Tab */}
      {activeTab === 'feedback' && (
        <div className="ai-section">
          <div className="card" style={{marginBottom: 20}}>
            <h3 style={{marginBottom: 12, color: 'var(--text-primary)'}}>Select Employee for Feedback</h3>
            <select className="form-select" value={feedbackEmpId} onChange={e => setFeedbackEmpId(e.target.value)}>
              <option value="">Choose an employee...</option>
              {employees.map(emp => (
                <option key={emp._id} value={emp._id}>{emp.name} - {emp.department} (Score: {emp.performanceScore})</option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary" onClick={handleFeedback} disabled={loading || !feedbackEmpId}>
            {loading ? <><span className="spinner"></span> Generating...</> : '💬 Get AI Feedback'}
          </button>
        </div>
      )}

      {/* AI Response Display */}
      {result && (
        <div className="ai-response" style={{marginTop: 24}}>
          {result}
        </div>
      )}
    </div>
  );
}

export default AIRecommendations;
